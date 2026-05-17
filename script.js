const input = document.getElementById('inputText');
const output = document.getElementById('outputText');
const toAsciiBtn = document.getElementById('toAsciiBtn');
const toStringBtn = document.getElementById('toStringBtn');
const clearBtn = document.getElementById('clearBtn');

function toAsciiCSV(str) {
  return Array.from(str).map(ch => ch.codePointAt(0)).join(',');
}

function fromAsciiCSV(csv) {
  return csv.split(',')
    .map(code => String.fromCodePoint(parseInt(code.trim())))
    .join('');
}

toAsciiBtn.addEventListener('click', () => {
  output.value = toAsciiCSV(input.value || '');
});

toStringBtn.addEventListener('click', () => {
  try {
    input.value = fromAsciiCSV(output.value || '');
  } catch (e) {
    alert('Invalid ASCII codes. Please enter numbers separated by commas.');
  }
});

clearBtn.addEventListener('click', () => {
  input.value = '';
  output.value = '';
});
