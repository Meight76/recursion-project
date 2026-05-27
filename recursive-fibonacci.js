export default function fibsRec(num) {
    if (num === 1) return [0];
    if (num === 0) return [];

    const sequence = fibsRec(num - 1);
    sequence.push(sequence[sequence.length - 1] + (sequence[sequence.length - 2] === undefined ? 1 : sequence[sequence.length - 2]));
    return sequence;
};
