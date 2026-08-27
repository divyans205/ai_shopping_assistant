function recommend(){
  const product = document.getElementById('product').value.trim();
  const budget = Number(document.getElementById('budget').value);
  const priority = document.getElementById('priority').value;
  const result = document.getElementById('result');

  if(!product || !budget){
    result.classList.remove('hidden');
    result.innerHTML = '<h2>Please enter product and budget.</h2><p>Both fields are required.</p>';
    return;
  }

  const priorityText = {
    performance:'strong performance',
    value:'value for money',
    battery:'long battery life',
    camera:'camera quality'
  }[priority];

  result.classList.remove('hidden');
  result.innerHTML = `
    <span class="badge">AI Recommendation</span>
    <h2>Best strategy for your ${product} search</h2>
    <p>Based on your budget of <strong>₹${budget.toLocaleString('en-IN')}</strong>, prioritize <strong>${priorityText}</strong>.</p>
    <ul>
      <li>Compare at least 3 products before buying.</li>
      <li>Check important specifications and recent reviews.</li>
      <li>Prefer the option that gives the best balance of price and your selected priority.</li>
    </ul>
    <p><strong>Personalized suggestion:</strong> Stay within your budget and avoid paying extra for features you do not need.</p>
  `;
}
