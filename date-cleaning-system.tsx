import React, { useState, useCallback } from 'react';
import { Upload, Download, Calendar, Users, FileText, Trash2 } from 'lucide-react';
import * as XLSX from 'xlsx';

const DateCleaningSystem = () => {
  const [data, setData] = useState([]);
  const [processedData, setProcessedData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [referenceDate, setReferenceDate] = useState('2025-07-04');

  // File upload handler
  const handleFileUpload = useCallback((event) => {
    const file = event.target.files[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();
    
    reader.onload = (e) => {
      if (!e.target) return;
      try {
        const workbook = XLSX.read(e.target.result, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        // Convert to JSON with headers
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        if (jsonData.length > 1) {
          const headers = jsonData[0];
          const rows = jsonData.slice(1);
          
          const formattedData = rows.map((row, index) => ({
            id: index + 1,
            birthDate: row[0] || '',
            employmentDate: row[1] || '',
            originalBirthDate: row[0] || '',
            originalEmploymentDate: row[1] || ''
          }));
          
          setData(formattedData);
        }
      } catch (error) {
        console.error('Error reading file:', error);
        alert('Error reading file. Please ensure it\'s a valid Excel file.');
      } finally {
        setLoading(false);
      }
    };

    reader.readAsBinaryString(file);
  }, []);

  // Date parsing function - handles DD/MM/YYYY format and Excel serial dates
  const parseDate = (dateStr) => {
    if (!dateStr || dateStr === '') return null;
    
    const str = dateStr.toString().trim();
    
    // First check if it's a text date with slashes (DD/MM/YYYY or DD/MM/YY)
    if (str.includes('/') || str.includes('-') || str.includes('.')) {
      // Handle DD/MM/YYYY format
      const ddmmyyyy = str.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
      if (ddmmyyyy) {
        const day = parseInt(ddmmyyyy[1]);
        const month = parseInt(ddmmyyyy[2]);
        const year = parseInt(ddmmyyyy[3]);
        
        // Create date with day first (DD/MM/YYYY)
        const date = new Date(year, month - 1, day);
        
        if (!isNaN(date.getTime()) && date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day) {
          return date;
        }
      }
      
      // Handle DD/MM/YY format
      const ddmmyy = str.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2})$/);
      if (ddmmyy) {
        const day = parseInt(ddmmyy[1]);
        const month = parseInt(ddmmyy[2]);
        let year = parseInt(ddmmyy[3]);
        
        // Convert 2-digit year to 4-digit (assume 20xx for 00-30, 19xx for 31-99)
        if (year <= 30) {
          year += 2000;
        } else if (year <= 99) {
          year += 1900;
        }
        
        const date = new Date(year, month - 1, day);
        
        if (!isNaN(date.getTime()) && date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day) {
          return date;
        }
      }
    }
    
    // Only try Excel serial date conversion if it's purely numeric and within reasonable range
    const numericValue = parseFloat(str);
    if (!isNaN(numericValue) && str === numericValue.toString() && numericValue > 1000 && numericValue < 100000) {
      // Excel serial date (days since January 1, 1900)
      // Excel incorrectly treats 1900 as a leap year, so we need to account for that
      const excelEpoch = new Date(1900, 0, 1);
      const daysSinceEpoch = numericValue - 1; // Excel starts counting from 1
      const date = new Date(excelEpoch.getTime() + (daysSinceEpoch * 24 * 60 * 60 * 1000));
      
      // Handle Excel's leap year bug (subtract 1 day for dates after Feb 28, 1900)
      if (numericValue > 59) {
        date.setTime(date.getTime() - (24 * 60 * 60 * 1000));
      }
      
      return date;
    }

    return null;
  };

  // Date cleaning function
  const cleanDates = () => {
    setLoading(true);
    
    setTimeout(() => {
      const cleaned = data.map(row => {
        const cleanedBirthDate = parseDate(row.birthDate);
        const cleanedEmploymentDate = parseDate(row.employmentDate);
        
        return {
          ...row,
          cleanedBirthDate,
          cleanedEmploymentDate,
          cleanedBirthDateStr: cleanedBirthDate ? 
            `${(cleanedBirthDate.getMonth() + 1).toString().padStart(2, '0')}/${cleanedBirthDate.getDate().toString().padStart(2, '0')}/${cleanedBirthDate.getFullYear()}` : 
            'Invalid Date',
          cleanedEmploymentDateStr: cleanedEmploymentDate ? 
            `${(cleanedEmploymentDate.getMonth() + 1).toString().padStart(2, '0')}/${cleanedEmploymentDate.getDate().toString().padStart(2, '0')}/${cleanedEmploymentDate.getFullYear()}` : 
            'Invalid Date'
        };
      });
      
      setProcessedData(cleaned);
      setLoading(false);
    }, 500);
  };

  // Age calculation function
  const calculateAges = () => {
    if (processedData.length === 0) return;
    
    setLoading(true);
    
    setTimeout(() => {
      const refDate = new Date(referenceDate);
      
      const withAges = processedData.map(row => {
        let age: number | null = null;
        
        if (row.cleanedBirthDate && !isNaN(row.cleanedBirthDate.getTime())) {
          const birthDate = row.cleanedBirthDate;
          const diffTime = refDate.getTime() - birthDate.getTime();
          const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
          age = Math.floor(diffDays / 365.25); // More accurate age calculation
        }
        
        return {
          ...row,
          age: age !== null ? age : 'N/A'
        };
      });
      
      setProcessedData(withAges);
      setLoading(false);
    }, 500);
  };

  // Generate CSV content
  const generateCSVContent = () => {
    if (processedData.length === 0) return '';
    
    const exportData = processedData.map(row => ({
      'Cleaned_Date_A': row.cleanedBirthDateStr,
      'Cleaned_Date_B': row.cleanedEmploymentDateStr,
      'Age': row.age
    }));
    
    // Create CSV content
    const headers = ['Cleaned_Date_A', 'Cleaned_Date_B', 'Age'];
    const csvContent = [
      headers.join(','),
      ...exportData.map(row => 
        headers.map(header => {
          const value = row[header];
          // Escape commas and quotes in CSV values
          if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
            return `"${value.replace(/"/g, '""')}"`;
          }
          return value;
        }).join(',')
      )
    ].join('\n');
    
    return csvContent;
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const csvContent = generateCSVContent();
    if (!csvContent) {
      alert('No data to copy!');
      return;
    }
    
    // Create a textarea element to hold the text
    const textArea = document.createElement('textarea');
    textArea.value = csvContent;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    
    try {
      // Select and copy the text
      textArea.focus();
      textArea.select();
      textArea.setSelectionRange(0, 99999); // For mobile devices
      
      // Try the modern clipboard API first
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(csvContent).then(() => {
          alert('CSV data copied to clipboard!');
        }).catch(() => {
          // Fallback to execCommand
          const successful = document.execCommand('copy');
          if (successful) {
            alert('CSV data copied to clipboard!');
          } else {
            alert('Failed to copy to clipboard. Please select and copy the data manually from the table.');
          }
        });
      } else {
        // Use execCommand for older browsers
        const successful = document.execCommand('copy');
        if (successful) {
          alert('CSV data copied to clipboard!');
        } else {
          alert('Failed to copy to clipboard. Please select and copy the data manually from the table.');
        }
      }
    } catch (err) {
      console.error('Failed to copy: ', err);
      alert('Failed to copy to clipboard. Please select and copy the data manually from the table.');
    } finally {
      // Clean up
      document.body.removeChild(textArea);
    }
  };

  // Export to CSV (for IDE environments)
  const exportToCSV = () => {
    const csvContent = generateCSVContent();
    if (!csvContent) return;
    
    try {
      // Create and download CSV file
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'cleaned_dates_with_ages.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Export failed:', err);
      alert('Export failed. Please use the Copy to Clipboard button instead.');
    }
  };

  // Clear all data
  const clearData = () => {
    setData([]);
    setProcessedData([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Date Cleaning & Age Calculator</h1>
            <p className="text-gray-600">Upload Excel files to clean dates and calculate ages</p>
          </div>

          {/* Upload Section */}
          <div className="mb-8">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors">
              <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <div>
                <span className="text-lg font-medium text-gray-700 block">Upload Excel File</span>
                <p className="text-sm text-gray-500 mt-1 mb-4">Supports .xlsx, .xls files with dates in columns A and B</p>
                <input
                  type="file"
                  accept=".xlsx,.xls"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label 
                  htmlFor="file-upload" 
                  className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  Choose File
                </label>
              </div>
            </div>
          </div>

          {/* Reference Date Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reference Date for Age Calculation
            </label>
            <input
              type="date"
              value={referenceDate}
              onChange={(e) => setReferenceDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Action Buttons */}
          {data.length > 0 && (
            <div className="flex flex-wrap gap-4 mb-8">
              <button
                onClick={cleanDates}
                disabled={loading}
                className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                <Calendar className="h-5 w-5" />
                Clean Dates
              </button>
              
              <button
                onClick={calculateAges}
                disabled={loading || processedData.length === 0}
                className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
              >
                <Users className="h-5 w-5" />
                Calculate Ages
              </button>
              
              <button
                onClick={copyToClipboard}
                disabled={processedData.length === 0}
                className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                <FileText className="h-5 w-5" />
                Copy to Clipboard
              </button>
              
              <button
                onClick={exportToCSV}
                disabled={processedData.length === 0}
                className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <Download className="h-5 w-5" />
                Export CSV
              </button>
              
              <button
                onClick={clearData}
                className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
              >
                <Trash2 className="h-5 w-5" />
                Clear Data
              </button>
            </div>
          )}

          {/* Loading Indicator */}
          {loading && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Processing data...</p>
            </div>
          )}

          {/* Data Preview */}
          {processedData.length > 0 && (
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Processed Data Preview</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Original Birth Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Original Employment Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Cleaned Birth Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Cleaned Employment Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Age
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {processedData.slice(0, 10).map((row, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {row.originalBirthDate}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {row.originalEmploymentDate}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {row.cleanedBirthDateStr}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {row.cleanedEmploymentDateStr}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {row.age}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {processedData.length > 10 && (
                  <p className="text-center text-gray-500 mt-4">
                    Showing first 10 rows of {processedData.length} total rows
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Stats */}
          {data.length > 0 && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <FileText className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-800">Total Records</h3>
                <p className="text-3xl font-bold text-blue-600">{data.length}</p>
              </div>
              <div className="bg-green-50 rounded-lg p-6 text-center">
                <Calendar className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-800">Cleaned Dates</h3>
                <p className="text-3xl font-bold text-green-600">
                  {processedData.filter(row => row.cleanedBirthDateStr !== 'Invalid Date').length}
                </p>
              </div>
              <div className="bg-purple-50 rounded-lg p-6 text-center">
                <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-800">Ages Calculated</h3>
                <p className="text-3xl font-bold text-purple-600">
                  {processedData.filter(row => row.age !== 'N/A').length}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DateCleaningSystem;