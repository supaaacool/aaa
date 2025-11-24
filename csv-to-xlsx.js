#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

/**
 * Convert CSV file to XLSX format
 * @param {string} csvFilePath - Path to the CSV file
 * @param {string} xlsxFilePath - Path for the output XLSX file (optional)
 */
function convertCsvToXlsx(csvFilePath, xlsxFilePath) {
  try {
    // Check if CSV file exists
    if (!fs.existsSync(csvFilePath)) {
      console.error(`Error: CSV file not found: ${csvFilePath}`);
      process.exit(1);
    }

    // Read the CSV file
    const csvData = fs.readFileSync(csvFilePath, 'utf8');

    // Parse CSV data
    const workbook = XLSX.read(csvData, { type: 'string', raw: true });

    // If no output path specified, create one based on input filename
    if (!xlsxFilePath) {
      const parsedPath = path.parse(csvFilePath);
      xlsxFilePath = path.join(parsedPath.dir, `${parsedPath.name}.xlsx`);
    }

    // Write the XLSX file
    XLSX.writeFile(workbook, xlsxFilePath);

    console.log(`✓ Successfully converted ${csvFilePath} to ${xlsxFilePath}`);
    return xlsxFilePath;
  } catch (error) {
    console.error(`Error converting CSV to XLSX: ${error.message}`);
    process.exit(1);
  }
}

/**
 * Convert multiple CSV files to XLSX
 * @param {string[]} csvFiles - Array of CSV file paths
 */
function convertMultipleFiles(csvFiles) {
  console.log(`Converting ${csvFiles.length} file(s)...\n`);

  csvFiles.forEach((file, index) => {
    console.log(`[${index + 1}/${csvFiles.length}] Converting ${file}...`);
    convertCsvToXlsx(file);
  });

  console.log(`\n✓ All files converted successfully!`);
}

// CLI usage
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('CSV to XLSX Converter');
    console.log('====================\n');
    console.log('Usage:');
    console.log('  node csv-to-xlsx.js <input.csv> [output.xlsx]');
    console.log('  node csv-to-xlsx.js <file1.csv> <file2.csv> ...');
    console.log('\nExamples:');
    console.log('  node csv-to-xlsx.js data.csv');
    console.log('  node csv-to-xlsx.js data.csv output.xlsx');
    console.log('  node csv-to-xlsx.js file1.csv file2.csv file3.csv');
    process.exit(0);
  }

  // Check if last argument is intended as output file (only if 2 args and second ends with .xlsx)
  if (args.length === 2 && args[1].endsWith('.xlsx')) {
    convertCsvToXlsx(args[0], args[1]);
  } else {
    // Convert multiple files or single file with auto-generated output name
    convertMultipleFiles(args);
  }
}

module.exports = { convertCsvToXlsx, convertMultipleFiles };
