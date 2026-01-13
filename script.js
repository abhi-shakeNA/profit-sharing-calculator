document.addEventListener('DOMContentLoaded', () => {
    const profitInput = document.getElementById('profit');
    const calculateBtn = document.getElementById('calculate-btn');
    const resultsContainer = document.getElementById('results');

    // Abhishek's fields
    const abhiGrossEl = document.getElementById('abhi-gross');
    const abhiTaxEl = document.getElementById('abhi-tax');
    const abhiNetEl = document.getElementById('abhi-net');

    // Animesh's fields
    const aniGrossEl = document.getElementById('ani-gross');
    const aniTaxEl = document.getElementById('ani-tax');
    const aniNetEl = document.getElementById('ani-net');

    calculateBtn.addEventListener('click', () => {
        const profit = parseFloat(profitInput.value);

        if (isNaN(profit) || profit < 0) {
            alert('Please enter a valid profit amount.');
            return;
        }

        const shares = calculateShares(profit);
        updateUI(shares);
    });

    function calculateShares(totalProfit) {
        let abhiShare = 0;
        let aniShare = 0;
        let remainingProfit = totalProfit;

        // Slab 1: 0 - 100,000 (75% - 25%)
        const slab1Limit = 100000;
        const slab1Amount = Math.min(remainingProfit, slab1Limit);
        
        if (slab1Amount > 0) {
            abhiShare += slab1Amount * 0.75;
            aniShare += slab1Amount * 0.25;
            remainingProfit -= slab1Amount;
        }

        // Slab 2: 100,000 - 150,000 (62.5% - 37.5%)
        const slab2Limit = 50000; // 150k - 100k
        const slab2Amount = Math.min(remainingProfit, slab2Limit);

        if (slab2Amount > 0) {
            abhiShare += slab2Amount * 0.625;
            aniShare += slab2Amount * 0.375;
            remainingProfit -= slab2Amount;
        }

        // Slab 3: > 150,000 (50% - 50%)
        if (remainingProfit > 0) {
            abhiShare += remainingProfit * 0.50;
            aniShare += remainingProfit * 0.50;
        }

        // Tax Calculation (30%)
        const taxRate = 0.30;
        const abhiTax = abhiShare * taxRate;
        const aniTax = aniShare * taxRate;

        return {
            abhi: {
                gross: abhiShare,
                tax: abhiTax,
                net: abhiShare - abhiTax
            },
            ani: {
                gross: aniShare,
                tax: aniTax,
                net: aniShare - aniTax
            }
        };
    }

    function updateUI(shares) {
        // Remove hidden class to show results
        resultsContainer.classList.remove('hidden');

        // Format currency
        const format = (amount) => {
            return new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                maximumFractionDigits: 2
            }).format(amount);
        };

        // Update Abhishek's card
        abhiGrossEl.textContent = format(shares.abhi.gross);
        abhiTaxEl.textContent = `-${format(shares.abhi.tax)}`;
        abhiNetEl.textContent = format(shares.abhi.net);

        // Update Animesh's card
        aniGrossEl.textContent = format(shares.ani.gross);
        aniTaxEl.textContent = `-${format(shares.ani.tax)}`;
        aniNetEl.textContent = format(shares.ani.net);
    }
});
