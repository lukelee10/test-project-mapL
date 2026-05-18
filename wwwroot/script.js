/**
 * Fetch the base directory information from the API and update the input field with the response.
 * This function is called when the page loads to display the base directory information.
 * It makes a GET request to the '/api/files' endpoint and updates the input field with the response data.
 * If the request fails, it logs the error to the console.
 * Note: The API endpoint should return the base directory information as a string for this to work correctly.
 */
async function fetchBaseDirectory() {
    try {
        const response = await fetch('/api/files');

        // Check if the request was successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse the response as text
        const data = await response.text();
        console.log(data);

        // Use the data (e.g., update the DOM)
        document.getElementById('directory-input').value = data;
    } catch (error) {
        console.error("Fetch error:", error);
    }
}

/**
 * Fetch data from the API based on the provided path and update the DOM with the response.
 * This function makes a GET request to the '/api/files/{path}' endpoint, where {path} is the directory path provided as an argument.
 * It checks if the request was successful and parses the response as JSON. If the request fails, it logs the error to the console.
 * Upon successful retrieval of data, it updates the DOM elements with the file and directory information received from the API.
 * Note: The API endpoint should return a JSON object containing file and directory information for this to work correctly.
 * @param {string} path
 */
async function fetchData(path) {
    try {
        const response = await fetch('/api/files/' + path);

        // Check if the request was successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse the response as JSON
        const data = await response.json();
        console.log(data);

        // Use the data (e.g., update the DOM)
        document.getElementById('file-info').innerHTML = getDirInfoHtml(data);
    } catch (error) {
        console.error("Fetch error:", error);
    }
}

const getDirInfoHtml = dirInfo => `<div style="border: 1px solid black; padding: 10px; margin: 10px;">
    <p>Directory: ${dirInfo.name}</p>
    <p>Files (count = ${dirInfo.files?.length || 0}):</p>
    <ul>
        ${dirInfo.files?.map(file => `<li>${file.name} (size: ${file.size} bytes)</li>`).join('') || 'No files found'}
    </ul>
    <p>Subdirectories (count = ${dirInfo.subDirectories?.length || 0}):</p>
    <ul>
        ${dirInfo.subDirectories?.map(subDir => `<li>${getDirInfoHtml(subDir)}</li>`).join('') || 'No subdirectories found'}
    </ul></div>`;




// Call the function
fetchBaseDirectory().then(() => {
    // After fetching the base directory, fetchData('some-directory-path');
    document.getElementById('fetch-dir-info-btn').click();
});