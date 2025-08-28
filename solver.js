const fs = require('fs');

class SecretSharingSolver {
    constructor() {
        this.points = [];
    }

    // Convert a number from any base to decimal
    baseToDecimal(value, base) {
        const digits = "0123456789abcdefghijklmnopqrstuvwxyz";
        let result = 0;
        let power = 0;
        
        // Process from right to left
        for (let i = value.length - 1; i >= 0; i--) {
            const digit = value[i].toLowerCase();
            const digitValue = digits.indexOf(digit);
            
            if (digitValue >= base) {
                throw new Error(`Invalid digit '${digit}' for base ${base}`);
            }
            
            result += digitValue * Math.pow(base, power);
            power++;
        }
        
        return result;
    }

    // Parse JSON input and decode y values
    parseInput(jsonData) {
        const data = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
        
        this.n = data.keys.n;
        this.k = data.keys.k;
        this.points = [];
        
        console.log(`n (total roots): ${this.n}, k (minimum required): ${this.k}`);
        
        // Extract and decode points
        for (let key in data) {
            if (key !== 'keys') {
                const x = parseInt(key);
                const base = parseInt(data[key].base);
                const encodedY = data[key].value;
                
                // Decode y value from the given base to decimal
                const y = this.baseToDecimal(encodedY, base);
                
                this.points.push({ x, y });
                console.log(`Point: x=${x}, y=${y} (decoded from '${encodedY}' in base ${base})`);
            }
        }
        
        // Sort points by x coordinate for easier processing
        this.points.sort((a, b) => a.x - b.x);
    }

    // Lagrange interpolation to find the constant term (secret)
    lagrangeInterpolation() {
        if (this.points.length < this.k) {
            throw new Error(`Need at least ${this.k} points, but only have ${this.points.length}`);
        }
        
        // Use only the first k points (minimum required)
        const selectedPoints = this.points.slice(0, this.k);
        console.log(`\nUsing ${this.k} points for interpolation:`, selectedPoints);
        
        // Calculate f(0) using Lagrange interpolation
        // f(0) = sum(yi * Li(0)) where Li(0) is the Lagrange basis polynomial evaluated at 0
        let secret = 0;
        
        for (let i = 0; i < selectedPoints.length; i++) {
            const xi = selectedPoints[i].x;
            const yi = selectedPoints[i].y;
            
            // Calculate Li(0)
            let numerator = 1;
            let denominator = 1;
            
            for (let j = 0; j < selectedPoints.length; j++) {
                if (i !== j) {
                    const xj = selectedPoints[j].x;
                    numerator *= (0 - xj);  // (0 - xj)
                    denominator *= (xi - xj);  // (xi - xj)
                }
            }
            
            const Li_0 = numerator / denominator;
            secret += yi * Li_0;
            
            console.log(`Point ${i+1}: x=${xi}, y=${yi}, Li(0)=${Li_0}, contribution=${yi * Li_0}`);
        }
        
        return Math.round(secret);
    }

    // Solve the problem
    solve(inputFile) {
        try {
            // Read input from JSON file
            const jsonData = fs.readFileSync(inputFile, 'utf8');
            console.log("Input JSON loaded successfully\n");
            
            // Parse and decode
            this.parseInput(jsonData);
            
            // Find the secret
            const secret = this.lagrangeInterpolation();
            
            console.log(`\n=== RESULT ===`);
            console.log(`The secret (constant term c) is: ${secret}`);
            
            return secret;
            
        } catch (error) {
            console.error("Error:", error.message);
            return null;
        }
    }
}

// Test with sample data (if no file provided)
function testWithSampleData() {
    const solver = new SecretSharingSolver();
    
    // Test case 1
    console.log("=== TEST CASE 1 ===");
    const testCase1 = {
        "keys": {
            "n": 4,
            "k": 3
        },
        "1": {
            "base": "10",
            "value": "4"
        },
        "2": {
            "base": "2",
            "value": "111"
        },
        "3": {
            "base": "10",
            "value": "12"
        },
        "6": {
            "base": "4",
            "value": "213"
        }
    };
    
    solver.parseInput(testCase1);
    const secret1 = solver.lagrangeInterpolation();
    console.log(`Test Case 1 Secret: ${secret1}\n`);
    
    // Test case 2
    console.log("=== TEST CASE 2 ===");
    const testCase2 = {
        "keys": {
            "n": 10,
            "k": 7
        },
        "1": {
            "base": "6",
            "value": "13444211440455345511"
        },
        "2": {
            "base": "15",
            "value": "aed7015a346d63"
        },
        "3": {
            "base": "15",
            "value": "6aeeb69631c227c"
        },
        "4": {
            "base": "16",
            "value": "e1b5e05623d881f"
        },
        "5": {
            "base": "8",
            "value": "316034514573652620673"
        },
        "6": {
            "base": "3",
            "value": "2122212201122002221120200210011020220200"
        },
        "7": {
            "base": "3",
            "value": "20120221122211000100210021102001201112121"
        },
        "8": {
            "base": "6",
            "value": "20220554335330240002224253"
        },
        "9": {
            "base": "12",
            "value": "45153788322a1255483"
        },
        "10": {
            "base": "7",
            "value": "1101613130313526312514143"
        }
    };
    
    const solver2 = new SecretSharingSolver();
    solver2.parseInput(testCase2);
    const secret2 = solver2.lagrangeInterpolation();
    console.log(`Test Case 2 Secret: ${secret2}`);
}

// Main execution
function main() {
    const args = process.argv.slice(2);
    
    if (args.length > 0) {
        // If a file path is provided
        const solver = new SecretSharingSolver();
        solver.solve(args[0]);
    } else {
        // Test with embedded sample data
        console.log("No input file provided. Running with sample test cases...\n");
        testWithSampleData();
    }
}

// Export for module usage
module.exports = SecretSharingSolver;

// Run if this file is executed directly
if (require.main === module) {
    main();
}