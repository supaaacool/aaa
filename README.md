# CSV to XLSX Converter

A simple Node.js tool to convert CSV files to Excel XLSX format.

## Features

- Convert single or multiple CSV files to XLSX
- Automatic output filename generation
- Custom output filename support
- Preserves data formatting
- Command-line interface

## Installation

Install the required dependencies:

```bash
npm install
```

## Usage

### Basic Usage

Convert a single CSV file (output will be automatically named):

```bash
node csv-to-xlsx.js input.csv
```

### Specify Output Filename

Convert with a custom output filename:

```bash
node csv-to-xlsx.js input.csv output.xlsx
```

### Convert Multiple Files

Convert multiple CSV files at once:

```bash
node csv-to-xlsx.js file1.csv file2.csv file3.csv
```

### Show Help

Display usage information:

```bash
node csv-to-xlsx.js
```

## Examples

Given a CSV file `data.csv`:

```csv
Name,Age,City
John,25,New York
Jane,30,Los Angeles
Bob,35,Chicago
```

Run:

```bash
node csv-to-xlsx.js data.csv
```

Output: `data.xlsx` will be created in the same directory.

## Programmatic Usage

You can also use the converter in your Node.js code:

```javascript
const { convertCsvToXlsx, convertMultipleFiles } = require('./csv-to-xlsx');

// Convert single file
convertCsvToXlsx('input.csv', 'output.xlsx');

// Convert multiple files
convertMultipleFiles(['file1.csv', 'file2.csv']);
```

## Requirements

- Node.js (v12 or higher recommended)
- npm or yarn

## Dependencies

- [xlsx](https://www.npmjs.com/package/xlsx) - For reading and writing Excel files

## License

MIT
