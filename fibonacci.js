export default function fibs(num) {
    const sequence = [0, 1];
    if (num === 1) return [0];
    if (num === 0) return [];

    for (let i = 2; i < num; i++) {
        sequence.push(sequence[i - 2] + sequence[i - 1]);
    }
    return sequence;
};

