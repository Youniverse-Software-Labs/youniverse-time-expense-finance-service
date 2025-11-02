export class ArithmeticExpression {
    private isMatch = false;
    private literal: number;
    private operator: string;
    private variableId: number;

    constructor(private readonly expression?: string) {
        const regex = /^=(-?\d+(\.\d+)?)\s*([\+\-\*\/])\s*\{(\d+)\}$/;
        const match = this.expression?.match(regex);

        if (match) {
            this.literal = parseFloat(match[1]);
            this.operator = match[3];
            this.variableId = parseInt(match[4]);

            this.isMatch = true;
        }
    }

    get value() {
        if (!this.isMatch) return undefined;

        return {
            literal: this.literal,
            operator: this.operator,
            variableId: this.variableId,
        };
    }
}
