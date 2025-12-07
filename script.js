// Tab switching function
function switchTab(tabName) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from all buttons
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// Notification System
function showNotification(message, type = 'success', duration = 4000) {
    const container = document.getElementById('notification-container');
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠'
    };
    
    notification.innerHTML = `
        <span class="icon">${icons[type]}</span>
        <span class="text">${message}</span>
        <button class="notification-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    container.appendChild(notification);
    
    // Auto remove after duration
    if (duration > 0) {
        setTimeout(() => {
            if (notification.parentElement) {
                notification.classList.add('removing');
                setTimeout(() => {
                    notification.remove();
                }, 400);
            }
        }, duration);
    }
}

// Law 1: Momentum (p = m*v)
function calculateMomentum() {
    const mass = parseFloat(document.getElementById('law1_mass').value);
    const velocity = parseFloat(document.getElementById('law1_velocity').value);
    const resultDiv = document.getElementById('law1_result');

    if (isNaN(mass) || isNaN(velocity)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        showNotification('Please enter valid values for mass and velocity', 'error', 3000);
        return;
    }

    const momentum = mass * velocity;
    resultDiv.classList.remove('empty');
    resultDiv.textContent = `Momentum (p) = ${momentum.toFixed(4)} kg·m/s`;
    showNotification(`Momentum calculated: ${momentum.toFixed(4)} kg·m/s`, 'success', 3000);
}

// Law 2: Force (F = m*a)
function calculateForce() {
    const mass = parseFloat(document.getElementById('law2_mass').value);
    const acceleration = parseFloat(document.getElementById('law2_accel').value);
    const resultDiv = document.getElementById('law2_force_result');

    if (isNaN(mass) || isNaN(acceleration)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        showNotification('Please enter valid values for mass and acceleration', 'error', 3000);
        return;
    }

    const force = mass * acceleration;
    resultDiv.classList.remove('empty');
    resultDiv.textContent = `Force (F) = ${force.toFixed(4)} N (Newtons)`;
    showNotification(`Force calculated: ${force.toFixed(4)} N`, 'success', 3000);
}

// Law 2: Acceleration (a = F/m)
function calculateAcceleration() {
    const force = parseFloat(document.getElementById('law2_force').value);
    const mass = parseFloat(document.getElementById('law2_mass_accel').value);
    const resultDiv = document.getElementById('law2_accel_result');

    if (isNaN(force) || isNaN(mass)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    if (mass === 0) {
        resultDiv.textContent = 'Mass cannot be zero';
        resultDiv.classList.add('empty');
        return;
    }

    const acceleration = force / mass;
    resultDiv.classList.remove('empty');
    resultDiv.textContent = `Acceleration (a) = ${acceleration.toFixed(4)} m/s²`;
}

// Law 3: Reaction Force (F_reaction = -F_action)
function calculateReactionForce() {
    const actionForce = parseFloat(document.getElementById('law3_force').value);
    const resultDiv = document.getElementById('law3_result');

    if (isNaN(actionForce)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    const reactionForce = -actionForce;
    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Action Force:</strong> ${actionForce.toFixed(4)} N<br>
                          <strong>Reaction Force:</strong> ${reactionForce.toFixed(4)} N<br>
                          <em>(Equal magnitude, opposite direction)</em>`;
}

// Motion: Velocity and Distance (v = v0 + a*t, s = v0*t + 0.5*a*t²)
function calculateMotion() {
    const v0 = parseFloat(document.getElementById('motion_v0').value);
    const a = parseFloat(document.getElementById('motion_a').value);
    const t = parseFloat(document.getElementById('motion_t').value);
    const resultDiv = document.getElementById('motion_result');

    if (isNaN(v0) || isNaN(a) || isNaN(t)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    const finalVelocity = v0 + a * t;
    const distance = v0 * t + 0.5 * a * t * t;

    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Final Velocity:</strong> ${finalVelocity.toFixed(4)} m/s<br>
                          <strong>Distance:</strong> ${distance.toFixed(4)} m`;
}

// Motion: Distance with velocity (v² = v0² + 2*a*s)
function calculateDistance() {
    const v0 = parseFloat(document.getElementById('motion_v0_d').value);
    const vf = parseFloat(document.getElementById('motion_vf').value);
    const a = parseFloat(document.getElementById('motion_a_d').value);
    const resultDiv = document.getElementById('motion_distance_result');

    if (isNaN(v0) || isNaN(vf) || isNaN(a)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    if (a === 0) {
        resultDiv.textContent = 'Acceleration cannot be zero for this calculation';
        resultDiv.classList.add('empty');
        return;
    }

    // Using: vf² = v0² + 2*a*s
    // Solving for s: s = (vf² - v0²) / (2*a)
    const distance = (vf * vf - v0 * v0) / (2 * a);

    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Distance:</strong> ${distance.toFixed(4)} m<br>
                          <strong>Formula used:</strong> v² = v₀² + 2as`;
}

// Gravitational constant
const G = 6.674e-11; // m³/(kg·s²)

// Gravitational Force (F = G*m1*m2/r²)
function calculateGravitationalForce() {
    const mass1 = parseFloat(document.getElementById('grav_mass1').value);
    const mass2 = parseFloat(document.getElementById('grav_mass2').value);
    const distance = parseFloat(document.getElementById('grav_distance').value);
    const resultDiv = document.getElementById('grav_force_result');

    if (isNaN(mass1) || isNaN(mass2) || isNaN(distance)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    if (distance === 0) {
        resultDiv.textContent = 'Distance cannot be zero';
        resultDiv.classList.add('empty');
        return;
    }

    const force = (G * mass1 * mass2) / (distance * distance);
    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Gravitational Force:</strong> ${force.toFixed(6)} N<br>
                          <strong>Formula:</strong> F = G·m₁·m₂/r²<br>
                          <strong>G (Gravitational Constant):</strong> ${G} m³/(kg·s²)`;
}

// Weight (W = m*g)
function calculateWeight() {
    const mass = parseFloat(document.getElementById('weight_mass').value);
    const g = parseFloat(document.getElementById('weight_g').value);
    const resultDiv = document.getElementById('weight_result');

    if (isNaN(mass) || isNaN(g)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    const weight = mass * g;
    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Weight:</strong> ${weight.toFixed(4)} N<br>
                          <strong>Formula:</strong> W = m·g<br>
                          <em>Note: On Earth, g ≈ 9.81 m/s²</em>`;
}

// Gravitational Field Strength (g = G*M/r²)
function calculateGravitationalField() {
    const mass = parseFloat(document.getElementById('field_mass').value);
    const distance = parseFloat(document.getElementById('field_distance').value);
    const resultDiv = document.getElementById('field_result');

    if (isNaN(mass) || isNaN(distance)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    if (distance === 0) {
        resultDiv.textContent = 'Distance cannot be zero';
        resultDiv.classList.add('empty');
        return;
    }

    const fieldStrength = (G * mass) / (distance * distance);
    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Gravitational Field Strength:</strong> ${fieldStrength.toFixed(6)} m/s²<br>
                          <strong>Formula:</strong> g = G·M/r²`;
}

// Escape Velocity (v = √(2*G*M/r))
function calculateEscapeVelocity() {
    const mass = parseFloat(document.getElementById('escape_mass').value);
    const distance = parseFloat(document.getElementById('escape_distance').value);
    const resultDiv = document.getElementById('escape_result');

    if (isNaN(mass) || isNaN(distance)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    if (distance === 0 || mass === 0) {
        resultDiv.textContent = 'Mass and distance cannot be zero';
        resultDiv.classList.add('empty');
        return;
    }

    const escapeVelocity = Math.sqrt((2 * G * mass) / distance);
    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Escape Velocity:</strong> ${escapeVelocity.toFixed(4)} m/s<br>
                          <strong>Formula:</strong> v = √(2·G·M/r)<br>
                          <em>Minimum speed to escape gravitational field</em>`;
}

// Orbital Velocity (v = √(G*M/r))
function calculateOrbitalVelocity() {
    const mass = parseFloat(document.getElementById('orbital_mass').value);
    const radius = parseFloat(document.getElementById('orbital_radius').value);
    const resultDiv = document.getElementById('orbital_result');

    if (isNaN(mass) || isNaN(radius)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    if (radius === 0 || mass === 0) {
        resultDiv.textContent = 'Mass and radius cannot be zero';
        resultDiv.classList.add('empty');
        return;
    }

    const orbitalVelocity = Math.sqrt((G * mass) / radius);
    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Orbital Velocity:</strong> ${orbitalVelocity.toFixed(4)} m/s<br>
                          <strong>Formula:</strong> v = √(G·M/r)<br>
                          <em>Speed needed for circular orbit</em>`;
}

// Orbital Period (T = 2π√(r³/G*M)) - Kepler's Third Law
function calculateOrbitalPeriod() {
    const mass = parseFloat(document.getElementById('period_mass').value);
    const radius = parseFloat(document.getElementById('period_radius').value);
    const resultDiv = document.getElementById('period_result');

    if (isNaN(mass) || isNaN(radius)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    if (radius === 0 || mass === 0) {
        resultDiv.textContent = 'Mass and radius cannot be zero';
        resultDiv.classList.add('empty');
        return;
    }

    const period = 2 * Math.PI * Math.sqrt((radius * radius * radius) / (G * mass));
    const periodInHours = period / 3600;
    const periodInDays = periodInHours / 24;

    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Orbital Period:</strong> ${period.toFixed(2)} seconds<br>
                          <strong>In Hours:</strong> ${periodInHours.toFixed(4)} hours<br>
                          <strong>In Days:</strong> ${periodInDays.toFixed(4)} days<br>
                          <strong>Formula:</strong> T = 2π√(r³/G·M)<br>
                          <em>Kepler's Third Law</em>`;
}

// Gravitational Potential Energy (U = -G*M*m/r)
function calculatePotentialEnergy() {
    const massM = parseFloat(document.getElementById('potential_mass_central').value);
    const massM2 = parseFloat(document.getElementById('potential_mass_object').value);
    const distance = parseFloat(document.getElementById('potential_distance').value);
    const resultDiv = document.getElementById('potential_result');

    if (isNaN(massM) || isNaN(massM2) || isNaN(distance)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    if (distance === 0) {
        resultDiv.textContent = 'Distance cannot be zero';
        resultDiv.classList.add('empty');
        return;
    }

    const potentialEnergy = -(G * massM * massM2) / distance;
    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Gravitational Potential Energy:</strong> ${potentialEnergy.toFixed(6)} J<br>
                          <strong>Formula:</strong> U = -G·M·m/r<br>
                          <em>Note: Negative value indicates bound system</em>`;
}

// Coulomb's Law Calculations
const k = 8.987551787e9; // Coulomb's constant in N·m²/C²
const epsilon0 = 8.854187817e-12; // Permittivity of free space in F/m

// Electrostatic Force (F = k*q1*q2/r²)
function calculateCoulombForce() {
    const q1 = parseFloat(document.getElementById('coulomb_q1').value);
    const q2 = parseFloat(document.getElementById('coulomb_q2').value);
    const distance = parseFloat(document.getElementById('coulomb_distance').value);
    const resultDiv = document.getElementById('coulomb_force_result');

    if (isNaN(q1) || isNaN(q2) || isNaN(distance)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        showNotification('Please enter valid values for charges and distance', 'error', 3000);
        return;
    }

    if (distance === 0) {
        resultDiv.textContent = 'Distance cannot be zero';
        resultDiv.classList.add('empty');
        showNotification('Distance cannot be zero', 'error', 3000);
        return;
    }

    const force = (k * Math.abs(q1 * q2)) / (distance * distance);
    const forceType = (q1 * q2 > 0) ? 'Repulsive' : 'Attractive';

    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Electrostatic Force:</strong> ${force.toFixed(6)} N<br>
                          <strong>Type:</strong> ${forceType}<br>
                          <strong>Formula:</strong> F = k·q₁·q₂/r²<br>
                          <strong>k (Coulomb's Constant):</strong> ${k} N·m²/C²`;
    showNotification(`Electrostatic force: ${force.toFixed(6)} N (${forceType})`, 'success', 3000);
}

// Electric Field Strength (E = k*Q/r²)
function calculateElectricField() {
    const charge = parseFloat(document.getElementById('field_charge').value);
    const distance = parseFloat(document.getElementById('field_charge_distance').value);
    const resultDiv = document.getElementById('electric_field_result');

    if (isNaN(charge) || isNaN(distance)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    if (distance === 0) {
        resultDiv.textContent = 'Distance cannot be zero';
        resultDiv.classList.add('empty');
        return;
    }

    const field = (k * Math.abs(charge)) / (distance * distance);
    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Electric Field Strength:</strong> ${field.toFixed(6)} N/C<br>
                          <strong>Formula:</strong> E = k·Q/r²<br>
                          <em>Field points away from positive charge, toward negative charge</em>`;
}

// Electric Potential (V = k*Q/r)
function calculateElectricPotential() {
    const charge = parseFloat(document.getElementById('potential_charge').value);
    const distance = parseFloat(document.getElementById('potential_charge_distance').value);
    const resultDiv = document.getElementById('electric_potential_result');

    if (isNaN(charge) || isNaN(distance)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    if (distance === 0) {
        resultDiv.textContent = 'Distance cannot be zero';
        resultDiv.classList.add('empty');
        return;
    }

    const potential = (k * charge) / distance;
    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Electric Potential:</strong> ${potential.toFixed(6)} V<br>
                          <strong>Formula:</strong> V = k·Q/r<br>
                          <em>Potential energy per unit charge</em>`;
}

// Electric Potential Energy (U = k*q1*q2/r)
function calculateElectricPotentialEnergy() {
    const q1 = parseFloat(document.getElementById('energy_q1').value);
    const q2 = parseFloat(document.getElementById('energy_q2').value);
    const distance = parseFloat(document.getElementById('energy_distance').value);
    const resultDiv = document.getElementById('electric_potential_energy_result');

    if (isNaN(q1) || isNaN(q2) || isNaN(distance)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    if (distance === 0) {
        resultDiv.textContent = 'Distance cannot be zero';
        resultDiv.classList.add('empty');
        return;
    }

    const energy = (k * q1 * q2) / distance;
    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Electric Potential Energy:</strong> ${energy.toFixed(6)} J<br>
                          <strong>Formula:</strong> U = k·q₁·q₂/r<br>
                          <em>Positive: repulsive interaction, Negative: attractive</em>`;
}

// Electric Field Between Parallel Plates (E = V/d)
function calculateParallelPlateField() {
    const voltage = parseFloat(document.getElementById('plate_voltage').value);
    const distance = parseFloat(document.getElementById('plate_distance').value);
    const resultDiv = document.getElementById('plate_field_result');

    if (isNaN(voltage) || isNaN(distance)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    if (distance === 0) {
        resultDiv.textContent = 'Distance cannot be zero';
        resultDiv.classList.add('empty');
        return;
    }

    const field = Math.abs(voltage) / distance;
    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Electric Field:</strong> ${field.toFixed(6)} V/m or N/C<br>
                          <strong>Formula:</strong> E = V/d<br>
                          <em>Uniform field between parallel plates</em>`;
}

// Update capacitance method display
function updateCapacitanceMethod() {
    const method = document.getElementById('capacitance_method').value;
    document.getElementById('geometric_method').style.display = method === 'geometric' ? 'block' : 'none';
    document.getElementById('charge_method').style.display = method === 'charge' ? 'block' : 'none';
}

// Capacitance (C = ε₀*A/d or C = Q/V)
function calculateCapacitance() {
    const method = document.getElementById('capacitance_method').value;
    const resultDiv = document.getElementById('capacitance_result');

    let capacitance;

    if (method === 'geometric') {
        const area = parseFloat(document.getElementById('capacitance_area').value);
        const distance = parseFloat(document.getElementById('capacitance_distance').value);

        if (isNaN(area) || isNaN(distance)) {
            resultDiv.textContent = 'Please enter valid values';
            resultDiv.classList.add('empty');
            return;
        }

        if (distance === 0 || area === 0) {
            resultDiv.textContent = 'Area and distance cannot be zero';
            resultDiv.classList.add('empty');
            return;
        }

        capacitance = (epsilon0 * area) / distance;
        resultDiv.classList.remove('empty');
        resultDiv.innerHTML = `<strong>Capacitance:</strong> ${capacitance.toFixed(12)} F<br>
                              <strong>In pF:</strong> ${(capacitance * 1e12).toFixed(4)} pF<br>
                              <strong>Formula:</strong> C = ε₀·A/d<br>
                              <strong>ε₀ (Permittivity):</strong> ${epsilon0} F/m`;
    } else {
        const charge = parseFloat(document.getElementById('capacitance_charge').value);
        const voltage = parseFloat(document.getElementById('capacitance_voltage').value);

        if (isNaN(charge) || isNaN(voltage)) {
            resultDiv.textContent = 'Please enter valid values';
            resultDiv.classList.add('empty');
            return;
        }

        if (voltage === 0) {
            resultDiv.textContent = 'Voltage cannot be zero';
            resultDiv.classList.add('empty');
            return;
        }

        capacitance = charge / voltage;
        resultDiv.classList.remove('empty');
        resultDiv.innerHTML = `<strong>Capacitance:</strong> ${capacitance.toFixed(12)} F<br>
                              <strong>In μF:</strong> ${(capacitance * 1e6).toFixed(6)} μF<br>
                              <strong>Formula:</strong> C = Q/V`;
    }
}

// Charge Storage (Q = C*V)
function calculateChargeStorage() {
    const capacitance = parseFloat(document.getElementById('storage_capacitance').value);
    const voltage = parseFloat(document.getElementById('storage_voltage').value);
    const resultDiv = document.getElementById('storage_result');

    if (isNaN(capacitance) || isNaN(voltage)) {
        resultDiv.textContent = 'Please enter valid values';
        resultDiv.classList.add('empty');
        return;
    }

    const charge = capacitance * voltage;
    resultDiv.classList.remove('empty');
    resultDiv.innerHTML = `<strong>Stored Charge:</strong> ${charge.toFixed(9)} C<br>
                          <strong>In μC:</strong> ${(charge * 1e6).toFixed(6)} μC<br>
                          <strong>Formula:</strong> Q = C·V`;
}
// for law 4: Gravitational Force (F = G * (m1*m2) / r²)
// function calculateGravitationalForce() {
//     const G = 6.67430e-11; // Gravitational constant in m³·kg⁻¹·s⁻²
//     const m1 = parseFloat(document.getElementById('law4_mass1').value);
//     const m2 = parseFloat(document.getElementById('law4_mass2').value);
//     const r = parseFloat(document.getElementById('law4_distance').value);
//     const resultDiv = document.getElementById('law4_result');

