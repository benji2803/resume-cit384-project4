// CIT 384 Project 4: Fetch JSON without reloading the page.
document.querySelector('#load-data').addEventListener('click', async () => {
  const output = document.querySelector('#data-output');

  try {
    const response = await fetch('data.json');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    output.textContent = data.message;
  } catch (error) {
    output.textContent = 'Sorry, the data could not be loaded.';
  }
});
