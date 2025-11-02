import Big from 'big.js';
import { AccountWithHierarchy } from '../account/account.types.js';

export interface HierarchyWithMapping {
    roots: Hierarchy[];
    map: Map<number, Hierarchy>;
}

export class Hierarchy {
    id: number;
    name: string;
    children: Hierarchy[];
    isOpen: boolean = false;
    keywords: string | undefined;
    values: number[] = [];
    level: number = 0;
    parentId: number | undefined;
    formula: string | undefined;

    constructor(
        id: number,
        name: string,
        keywords: string | undefined,
        parentId: number | undefined,
        formula: string | undefined,
    ) {
        this.id = id;
        this.name = name;
        this.keywords = keywords;
        this.children = [];
        this.parentId = parentId;
        this.formula = formula;
    }

    static fromTable(entries: AccountWithHierarchy[]): Hierarchy[] {
        return this.fromTableWithMapping(entries).roots;
    }

    // Static method to build the hierarchy from a list of table entries
    static fromTableWithMapping(entries: AccountWithHierarchy[]): HierarchyWithMapping {
        // Create a map to hold references to all nodes
        const map: Map<number, Hierarchy> = new Map();
        const roots: Hierarchy[] = [];

        // Initialize all entries as Hierarchy nodes
        for (const account of entries) {
            map.set(
                account.id,
                new Hierarchy(
                    account.id,
                    account.name,
                    account.keywords,
                    account.parent_id,
                    account.formula,
                ),
            );
        }

        // Build the tree structure
        for (const entry of entries) {
            const node = map.get(entry.id);
            if (!entry.parent_id) {
                // This is a root node
                if (node) roots.push(node);
            } else {
                // This is a child node, add it to its parent's children
                const parentNode = map.get(entry.parent_id);
                if (parentNode && node) {
                    parentNode.children.push(node);
                }
            }
        }

        // Function to set levels recursively
        function setLevels(node: Hierarchy, currentLevel: number): void {
            node.level = currentLevel; // Set the current level
            for (const child of node.children) {
                setLevels(child, currentLevel + 1); // Recursively set levels for children
            }
        }

        // Set levels for each root node
        for (const root of roots) {
            setLevels(root, 0); // Start with level 0 for root nodes
        }

        const res: HierarchyWithMapping = { roots: roots, map: map };
        return res;
    }

    display(indent: number = 0): string {
        // Accumulate the current node's representation
        let result = `${' '.repeat(indent)}${this.id} # ${this.name} \n`;
        // Recursively accumulate each child's representation
        for (const child of this.children) {
            result += child.display(indent + 2);
        }
        return result;
    }

    addValue(amount: Big, monthIndex: number, outer: Map<number, Map<number, Big>>) {
        let map = outer.get(this.id);
        if (!map) {
            map = new Map<number, Big>();
            outer.set(this.id, map);
        }

        const currentValue: Big = map.get(monthIndex) || Big(0);
        const newValue: Big = currentValue.add(amount);
        map.set(monthIndex, newValue);
        outer.set(this.id, map);
    }

    storeValues(
        outer: Map<number, Map<number, Big>>,
        maxIndex: number,
        itemId: number,
        init: boolean,
    ) {
        if (init || this.values.length != maxIndex + 1) {
            // Allocate an array of the required length, initialized with zeros
            this.values = new Array(maxIndex + 1).fill(0);
        }

        const map: Map<number, Big> = outer.get(itemId) || new Map<number, Big>();
        // Populate the array with values from the map
        map.forEach((value, key) => {
            this.values[key] = this.values[key] + value.toNumber();
        });
    }
}
