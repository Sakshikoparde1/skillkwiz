export const downloadDummyFile = (fileName: string) => {
  // Create a simple text content for the dummy file
  const content = `SkillKwiz - ${fileName}
  
This is a dummy file for demonstration purposes.

Thank you for your interest in SkillKwiz!

For more information, visit: https://skillkwiz.com
`;

  // Create a blob from the content
  const blob = new Blob([content], { type: 'text/plain' });
  
  // Create a temporary URL for the blob
  const url = window.URL.createObjectURL(blob);
  
  // Create a temporary anchor element and trigger download
  const link = document.createElement('a');
  link.href = url;
  link.download = `${fileName}.txt`;
  document.body.appendChild(link);
  link.click();
  
  // Clean up
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};
