function calculateLife() {
    const birthdate = document.getElementById('birthdate').value;
    
    if (!birthdate) {
        alert('Please enter your birth date');
        return;
    }
    
    const birth = new Date(birthdate);
    const today = new Date();
    const msPerWeek = 1000 * 60 * 60 * 24 * 7;
    const weeksLived = Math.floor((today - birth) / msPerWeek);
    const totalWeeks = 80 * 52; // 4160 weeks (80 years)
    
    document.getElementById('stats').innerHTML = `
        <p>You have lived <strong>${weeksLived}</strong> weeks out of approximately ${totalWeeks} weeks (80 years)</p>
    `;
    
    const grid = document.getElementById('grid');
    grid.innerHTML = '';
    
    for (let i = 0; i < totalWeeks; i++) {
        const week = document.createElement('div');
        week.className = 'week';
        if (i < weeksLived) {
            week.classList.add('lived');
        }
        grid.appendChild(week);
    }
}
