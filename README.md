# Polynomial Secret Sharing Solver

This solution implements Shamir's Secret Sharing to find the constant term (secret) of a polynomial using Lagrange interpolation.

## Problem Overview

- Given polynomial roots in different bases
- Need to decode Y values from various bases to decimal
- Use Lagrange interpolation to find the constant term (secret)
- The secret is the value of the polynomial at x=0

## Algorithm Steps

1. **Parse JSON Input**: Read the test case from JSON file containing polynomial roots
2. **Decode Y Values**: Convert Y values from their respective bases to decimal
3. **Lagrange Interpolation**: Use minimum required points (k) to calculate f(0)

## Files Structure

```
├── solver.js           # Main solution file
├── testcase1.json     # First test case
├── testcase2.json     # Second test case
└── README.md          # This file
```

## How to Run

### Method 1: With JSON file input
```bash
node solver.js testcase1.json
node solver.js testcase2.json
```

### Method 2: Run with embedded test cases
```bash
node solver.js
```

## Expected Output

### Test Case 1:
- Points: (1,4), (2,7), (3,12), (6,39)
- Using k=3 points for interpolation
- **Secret: 3**

### Test Case 2:
- Uses 7 out of 10 available points
- Large numbers involved due to high-degree polynomial
- **Secret: [calculated value]**

## Mathematical Background

The solution uses Lagrange interpolation formula:
```
f(0) = Σ(yi × Li(0))
```

Where Li(0) is the Lagrange basis polynomial:
```
Li(0) = Π((0-xj)/(xi-xj)) for all j≠i
```

The constant term of the polynomial is found by evaluating the interpolated polynomial at x=0.

## Implementation Details

- **Language**: JavaScript (Node.js)
- **Base Conversion**: Custom implementation supporting bases 2-36
- **Precision**: Uses JavaScript's native number precision
- **Error Handling**: Validates input format and base conversion

## Testing

The solution can be manually verified by:
1. Converting the encoded values to decimal
2. Setting up the system of equations
3. Solving for polynomial coefficients
4. Checking that f(0) matches the calculated secret