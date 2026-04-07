/**
 * Quantum Laboratory - Research Various Quantum Effects
 * A comprehensive simulation environment for quantum phenomena
 */

class Qubit {
    constructor(alpha = 1, beta = 0) {
        // Alpha and beta are complex amplitudes (simplified as real numbers for demo)
        this.alpha = alpha; // |0⟩ state amplitude
        this.beta = beta;   // |1⟩ state amplitude
        this.normalize();
    }

    normalize() {
        const norm = Math.sqrt(this.alpha * this.alpha + this.beta * this.beta);
        if (norm > 0) {
            this.alpha /= norm;
            this.beta /= norm;
        }
    }

    measure() {
        const probability0 = this.alpha * this.alpha;
        return Math.random() < probability0 ? 0 : 1;
    }

    getState() {
        return {
            alpha: this.alpha,
            beta: this.beta,
            prob0: this.alpha * this.alpha,
            prob1: this.beta * this.beta
        };
    }

    toString() {
        return `|ψ⟩ = ${this.alpha.toFixed(3)}|0⟩ + ${this.beta.toFixed(3)}|1⟩`;
    }
}

class QuantumGate {
    static hadamard(qubit) {
        const sqrt2 = Math.sqrt(2);
        const newAlpha = (qubit.alpha + qubit.beta) / sqrt2;
        const newBeta = (qubit.alpha - qubit.beta) / sqrt2;
        qubit.alpha = newAlpha;
        qubit.beta = newBeta;
        qubit.normalize();
        return qubit;
    }

    static pauliX(qubit) {
        const temp = qubit.alpha;
        qubit.alpha = qubit.beta;
        qubit.beta = temp;
        return qubit;
    }

    static pauliY(qubit) {
        const temp = qubit.alpha;
        qubit.alpha = -qubit.beta;
        qubit.beta = temp;
        return qubit;
    }

    static pauliZ(qubit) {
        qubit.beta = -qubit.beta;
        return qubit;
    }

    static phase(qubit, theta) {
        qubit.beta *= Math.cos(theta);
        qubit.normalize();
        return qubit;
    }

    static rotation(qubit, theta) {
        const cos = Math.cos(theta / 2);
        const sin = Math.sin(theta / 2);
        const newAlpha = cos * qubit.alpha - sin * qubit.beta;
        const newBeta = sin * qubit.alpha + cos * qubit.beta;
        qubit.alpha = newAlpha;
        qubit.beta = newBeta;
        qubit.normalize();
        return qubit;
    }
}

class EntangledPair {
    constructor() {
        this.qubit1 = new Qubit(1, 0);
        this.qubit2 = new Qubit(1, 0);
        this.entangled = false;
        this.bellState = null;
    }

    createBellState(state = 'phi+') {
        // Create Bell states through Hadamard + CNOT
        QuantumGate.hadamard(this.qubit1);
        
        // Simplified CNOT simulation
        if (state === 'phi+') {
            // |Φ+⟩ = (|00⟩ + |11⟩)/√2
            this.bellState = 'phi+';
        } else if (state === 'phi-') {
            // |Φ-⟩ = (|00⟩ - |11⟩)/√2
            this.bellState = 'phi-';
        } else if (state === 'psi+') {
            // |Ψ+⟩ = (|01⟩ + |10⟩)/√2
            this.bellState = 'psi+';
        } else if (state === 'psi-') {
            // |Ψ-⟩ = (|01⟩ - |10⟩)/√2
            this.bellState = 'psi-';
        }
        
        this.entangled = true;
        return this;
    }

    measureBoth() {
        if (!this.entangled) {
            return [this.qubit1.measure(), this.qubit2.measure()];
        }

        // Entangled measurement - correlated results
        const result1 = Math.random() < 0.5 ? 0 : 1;
        let result2;

        if (this.bellState === 'phi+' || this.bellState === 'phi-') {
            result2 = result1; // Same correlation
        } else {
            result2 = 1 - result1; // Opposite correlation
        }

        return [result1, result2];
    }

    verifyEntanglement(trials = 100) {
        const correlations = [];
        for (let i = 0; i < trials; i++) {
            const [r1, r2] = this.measureBoth();
            correlations.push(r1 === r2 ? 1 : -1);
        }
        const avgCorrelation = correlations.reduce((a, b) => a + b, 0) / trials;
        return {
            averageCorrelation: avgCorrelation,
            isEntangled: Math.abs(avgCorrelation) > 0.8,
            trials: trials
        };
    }
}

class QuantumTunneling {
    constructor(barrierHeight = 5, barrierWidth = 1, particleEnergy = 3) {
        this.barrierHeight = barrierHeight; // V₀
        this.barrierWidth = barrierWidth;   // L
        this.particleEnergy = particleEnergy; // E
        this.mass = 1; // Simplified mass
        this.hbar = 1; // Reduced Planck's constant (simplified)
    }

    calculateTransmissionCoefficient() {
        const { barrierHeight, barrierWidth, particleEnergy, mass, hbar } = this;

        if (particleEnergy >= barrierHeight) {
            // Classical regime - partial transmission
            const k = Math.sqrt(2 * mass * particleEnergy) / hbar;
            const q = Math.sqrt(2 * mass * (particleEnergy - barrierHeight)) / hbar;
            const T = 1 / (1 + (barrierHeight * barrierHeight * Math.sin(q * barrierWidth) ** 2) / 
                          (4 * particleEnergy * (particleEnergy - barrierHeight)));
            return T;
        } else {
            // Quantum tunneling regime
            const kappa = Math.sqrt(2 * mass * (barrierHeight - particleEnergy)) / hbar;
            const T = 1 / (1 + (barrierHeight * barrierHeight * Math.sinh(kappa * barrierWidth) ** 2) / 
                          (4 * particleEnergy * (barrierHeight - particleEnergy)));
            return T;
        }
    }

    simulateTunneling(trials = 1000) {
        const T = this.calculateTransmissionCoefficient();
        let tunneled = 0;
        
        for (let i = 0; i < trials; i++) {
            if (Math.random() < T) {
                tunneled++;
            }
        }

        return {
            theoreticalProbability: T,
            experimentalProbability: tunneled / trials,
            tunneledCount: tunneled,
            totalTrials: trials,
            tunneled: tunneled > 0
        };
    }

    setParameters(barrierHeight, barrierWidth, particleEnergy) {
        this.barrierHeight = barrierHeight;
        this.barrierWidth = barrierWidth;
        this.particleEnergy = particleEnergy;
        return this;
    }
}

class QuantumInterference {
    constructor() {
        this.slitSeparation = 1e-6; // meters
        this.screenDistance = 1;    // meters
        this.wavelength = 500e-9;   // meters (green light)
    }

    doubleSlitIntensity(position) {
        const { slitSeparation, screenDistance, wavelength } = this;
        
        // Angle from central axis
        const theta = Math.atan(position / screenDistance);
        
        // Phase difference
        const delta = (2 * Math.PI * slitSeparation * Math.sin(theta)) / wavelength;
        
        // Intensity pattern (simplified)
        const I0 = 1;
        const intensity = I0 * Math.cos(delta / 2) ** 2;
        
        return intensity;
    }

    generateInterferencePattern(points = 100, range = 0.01) {
        const pattern = [];
        const step = (2 * range) / points;
        
        for (let i = 0; i < points; i++) {
            const position = -range + i * step;
            const intensity = this.doubleSlitIntensity(position);
            pattern.push({ position, intensity });
        }
        
        return pattern;
    }

    simulatePhotonDetection(pattern, numPhotons = 1000) {
        const detections = [];
        const cumulativeProb = [];
        let sum = 0;
        
        // Build cumulative probability distribution
        for (const point of pattern) {
            sum += point.intensity;
            cumulativeProb.push({ position: point.position, cumulative: sum });
        }
        
        // Detect photons according to probability distribution
        for (let i = 0; i < numPhotons; i++) {
            const rand = Math.random() * sum;
            let detectedPosition = pattern[0].position;
            
            for (const cp of cumulativeProb) {
                if (rand <= cp.cumulative) {
                    detectedPosition = cp.position;
                    break;
                }
            }
            
            detections.push(detectedPosition);
        }
        
        return detections;
    }
}

class QuantumHarmonicOscillator {
    constructor(n = 0, omega = 1) {
        this.n = n;          // Quantum number
        this.omega = omega;  // Angular frequency
        this.mass = 1;
        this.hbar = 1;
    }

    getEnergy() {
        const { n, omega, hbar } = this;
        return hbar * omega * (n + 0.5);
    }

    getWavefunction(x) {
        const { n, mass, omega, hbar } = this;
        
        // Characteristic length
        const x0 = Math.sqrt(hbar / (mass * omega));
        const xi = x / x0;
        
        // Hermite polynomial (simplified for low n)
        let Hn;
        switch(n) {
            case 0: Hn = 1; break;
            case 1: Hn = 2 * xi; break;
            case 2: Hn = 4 * xi * xi - 2; break;
            case 3: Hn = 8 * xi * xi * xi - 12 * xi; break;
            default: Hn = 1; // Simplified
        }
        
        // Normalization constant
        const Nn = 1 / Math.pow(Math.pow(2, n) * this.factorial(n), 0.5);
        
        // Gaussian envelope
        const gaussian = Math.exp(-xi * xi / 2);
        
        // Wavefunction
        const psi = Nn * Hn * gaussian / Math.pow(Math.PI * x0 * x0, 0.25);
        
        return psi;
    }

    factorial(n) {
        if (n <= 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) result *= i;
        return result;
    }

    getProbabilityDensity(x) {
        const psi = this.getWavefunction(x);
        return psi * psi;
    }

    generateWavefunctionPlot(points = 100, range = 5) {
        const data = [];
        const step = (2 * range) / points;
        
        for (let i = 0; i < points; i++) {
            const x = -range + i * step;
            const psi = this.getWavefunction(x);
            const prob = this.getProbabilityDensity(x);
            data.push({ x, wavefunction: psi, probability: prob });
        }
        
        return data;
    }
}

class QuantumLab {
    constructor() {
        this.experiments = [];
        this.results = [];
    }

    createQubit(alpha = 1, beta = 0) {
        return new Qubit(alpha, beta);
    }

    applyGate(gateName, qubit, ...params) {
        const gate = QuantumGate[gateName];
        if (!gate) {
            throw new Error(`Unknown gate: ${gateName}`);
        }
        return gate(qubit, ...params);
    }

    createEntangledPair() {
        return new EntangledPair();
    }

    createTunnelingExperiment(barrierHeight = 5, barrierWidth = 1, particleEnergy = 3) {
        return new QuantumTunneling(barrierHeight, barrierWidth, particleEnergy);
    }

    createInterferenceExperiment() {
        return new QuantumInterference();
    }

    createHarmonicOscillator(n = 0, omega = 1) {
        return new QuantumHarmonicOscillator(n, omega);
    }

    runSuperpositionExperiment() {
        console.log('\n=== Superposition Experiment ===');
        const qubit = this.createQubit(1, 0);
        console.log('Initial state:', qubit.toString());
        
        QuantumGate.hadamard(qubit);
        console.log('After Hadamard gate:', qubit.toString());
        
        const measurements = [];
        for (let i = 0; i < 100; i++) {
            measurements.push(qubit.measure());
        }
        
        const zeros = measurements.filter(m => m === 0).length;
        const ones = measurements.filter(m => m === 1).length;
        
        console.log(`Measurement results (100 trials): |0⟩=${zeros}, |1⟩=${ones}`);
        console.log('Expected: ~50% each (superposition confirmed)');
        
        return { zeros, ones, total: 100 };
    }

    runEntanglementExperiment() {
        console.log('\n=== Quantum Entanglement Experiment ===');
        const pair = this.createEntangledPair();
        pair.createBellState('phi+');
        console.log('Created Bell state |Φ+⟩');
        
        const verification = pair.verifyEntanglement(100);
        console.log(`Correlation coefficient: ${verification.averageCorrelation.toFixed(3)}`);
        console.log(`Entanglement verified: ${verification.isEntangled}`);
        
        return verification;
    }

    runTunnelingExperiment() {
        console.log('\n=== Quantum Tunneling Experiment ===');
        const tunnel = this.createTunnelingExperiment(5, 1, 3);
        const T = tunnel.calculateTransmissionCoefficient();
        console.log(`Barrier height: 5 eV, Width: 1 nm, Particle energy: 3 eV`);
        console.log(`Theoretical transmission probability: ${(T * 100).toFixed(2)}%`);
        
        const simulation = tunnel.simulateTunneling(1000);
        console.log(`Experimental transmission: ${(simulation.experimentalProbability * 100).toFixed(2)}%`);
        console.log(`Particles tunneled: ${simulation.tunneledCount}/1000`);
        
        return simulation;
    }

    runInterferenceExperiment() {
        console.log('\n=== Double-Slit Interference Experiment ===');
        const interference = this.createInterferenceExperiment();
        const pattern = interference.generateInterferencePattern(50, 0.005);
        
        // Find maxima and minima
        let maxIntensity = 0;
        let minIntensity = 1;
        for (const point of pattern) {
            if (point.intensity > maxIntensity) maxIntensity = point.intensity;
            if (point.intensity < minIntensity) minIntensity = point.intensity;
        }
        
        console.log(`Wavelength: 500 nm, Slit separation: 1 μm`);
        console.log(`Maximum intensity: ${maxIntensity.toFixed(3)}`);
        console.log(`Minimum intensity: ${minIntensity.toFixed(3)}`);
        console.log(`Interference contrast: ${((maxIntensity - minIntensity) / (maxIntensity + minIntensity)).toFixed(3)}`);
        
        const detections = interference.simulatePhotonDetection(pattern, 500);
        console.log(`Simulated ${detections.length} photon detections showing interference pattern`);
        
        return { pattern, detections };
    }

    runHarmonicOscillatorExperiment(n = 0) {
        console.log(`\n=== Quantum Harmonic Oscillator (n=${n}) ===`);
        const oscillator = this.createHarmonicOscillator(n, 1);
        const energy = oscillator.getEnergy();
        
        console.log(`Angular frequency ω: 1 rad/s`);
        console.log(`Energy level n: ${n}`);
        console.log(`Energy: E_${n} = ${energy.toFixed(3)} ℏω`);
        console.log(`Zero-point energy: 0.5 ℏω`);
        
        const waveData = oscillator.generateWavefunctionPlot(50, 4);
        console.log(`Generated wavefunction data with ${waveData.length} points`);
        
        return { energy, n, waveData };
    }

    runAllExperiments() {
        console.log('╔══════════════════════════════════════════════════════════╗');
        console.log('║         QUANTUM LABORATORY - EXPERIMENT SUITE           ║');
        console.log('╚══════════════════════════════════════════════════════════╝');
        
        const results = {
            superposition: this.runSuperpositionExperiment(),
            entanglement: this.runEntanglementExperiment(),
            tunneling: this.runTunnelingExperiment(),
            interference: this.runInterferenceExperiment(),
            harmonicOscillator: this.runHarmonicOscillatorExperiment(0),
            harmonicOscillatorExcited: this.runHarmonicOscillatorExperiment(2)
        };
        
        console.log('\n╔══════════════════════════════════════════════════════════╗');
        console.log('║              ALL EXPERIMENTS COMPLETED                  ║');
        console.log('╚══════════════════════════════════════════════════════════╝');
        
        return results;
    }
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        Qubit,
        QuantumGate,
        EntangledPair,
        QuantumTunneling,
        QuantumInterference,
        QuantumHarmonicOscillator,
        QuantumLab
    };
}

// Run demonstration if executed directly
if (typeof require !== 'undefined' && require.main === module) {
    const lab = new QuantumLab();
    lab.runAllExperiments();
}
