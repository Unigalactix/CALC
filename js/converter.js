// Unit Converter Logic

const unitDefinitions = {
    length: {
        base: 'm',
        units: {
            'm': 1,
            'km': 1000,
            'cm': 0.01,
            'mm': 0.001,
            'ft': 0.3048,
            'in': 0.0254,
            'mi': 1609.344,
            'yd': 0.9144
        }
    },
    mass: {
        base: 'kg',
        units: {
            'kg': 1,
            'g': 0.001,
            'mg': 0.000001,
            'lb': 0.453592,
            'oz': 0.0283495
        }
    },
    temp: {
        base: 'C',
        // Temperature is special (offset), so handling separately in logic or using formulas
        isSpecial: true
    },
    speed: {
        base: 'm/s',
        units: {
            'm/s': 1,
            'km/h': 0.277778,
            'mph': 0.44704,
            'kn': 0.514444
        }
    }
};

class UnitConverter {
    constructor() {
        this.definitions = unitDefinitions;
    }

    getUnitNames(category) {
        if (!this.definitions[category]) return [];
        if (this.definitions[category].isSpecial && category === 'temp') {
            return ['Celsius (C)', 'Fahrenheit (F)', 'Kelvin (K)'];
        }
        return Object.keys(this.definitions[category].units);
    }

    convert(value, fromUnit, toUnit, category) {
        const val = parseFloat(value);
        if (isNaN(val)) return 0;

        if (category === 'temp') {
            return this.convertTemp(val, fromUnit, toUnit);
        }

        const data = this.definitions[category];
        if (!data) return val;

        const baseFactor = data.units[fromUnit];
        const targetFactor = data.units[toUnit];

        // Convert to base, then to target
        const inBase = val * baseFactor;
        return inBase / targetFactor;
    }

    convertTemp(val, from, to) {
        // Normalize names
        const f = from.charAt(0); // C, F, K
        const t = to.charAt(0);

        if (f === t) return val;

        let celsius;
        // To Celsius
        if (f === 'C') celsius = val;
        else if (f === 'F') celsius = (val - 32) * 5 / 9;
        else if (f === 'K') celsius = val - 273.15;

        // From Celsius
        if (t === 'C') return celsius;
        if (t === 'F') return (celsius * 9 / 5) + 32;
        if (t === 'K') return celsius + 273.15;

        return val;
    }
}

