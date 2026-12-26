// Script step in the "Custom Action Demo STP" action.
// Input:  source_date    e.g. 2026-12-16 07:50:02
// Output: formatted_date e.g. 16-12-2026 07:50:02
(function execute(inputs, outputs) {
    var raw = String(inputs.source_date || '').trim();
    var parts = raw.split(' ');
    var d = parts[0].split('-');

    if (d.length !== 3) {
        throw new Error('Invalid date. Got: [' + raw + '] length=' + raw.length);
    }

    outputs.formatted_date = d[2] + '-' + d[1] + '-' + d[0] +
        (parts[1] ? ' ' + parts[1] : '');
})(inputs, outputs);
