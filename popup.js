document.addEventListener('DOMContentLoaded', function() {
    const startDateInput = document.getElementById('start-date');
    const endDateInput = document.getElementById('end-date');
    const excludeWeekendsCheckbox = document.getElementById('exclude-weekends');
    const resultDisplay = document.getElementById('result-display');
    const resultContainer = document.querySelector('.result');

    // Set default dates (today and tomorrow)
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    startDateInput.value = formatDateForInput(today);
    endDateInput.value = formatDateForInput(tomorrow);

    // Add event listeners
    startDateInput.addEventListener('change', calculateDays);
    endDateInput.addEventListener('change', calculateDays);
    excludeWeekendsCheckbox.addEventListener('change', calculateDays);

    // Handle keyboard navigation for accessibility
    excludeWeekendsCheckbox.addEventListener('keydown', function(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.checked = !this.checked;
            calculateDays();
        }
    });

    // Calculate initial result
    calculateDays();

    function formatDateForInput(date) {
        return date.toISOString().split('T')[0];
    }

    function calculateDays() {
        const startDate = new Date(startDateInput.value);
        const endDate = new Date(endDateInput.value);
        const excludeWeekends = excludeWeekendsCheckbox.checked;

        // Validate dates
        if (!startDateInput.value || !endDateInput.value) {
            showResult('Please select both dates', false);
            return;
        }

        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
            showResult('Invalid date selected', false);
            return;
        }

        if (startDate > endDate) {
            showResult('Start date must be before end date', false);
            return;
        }

        let daysDifference;
        
        if (excludeWeekends) {
            daysDifference = calculateWeekdaysOnly(startDate, endDate);
        } else {
            daysDifference = calculateAllDays(startDate, endDate);
        }

        // Format result message
        let resultMessage;
        if (daysDifference === 0) {
            resultMessage = 'Same day selected';
        } else if (daysDifference === 1) {
            resultMessage = excludeWeekends ? '1 weekday' : '1 day';
        } else {
            resultMessage = excludeWeekends ? 
                `${daysDifference} weekdays` : 
                `${daysDifference} days`;
        }

        showResult(resultMessage, true);
    }

    function calculateAllDays(startDate, endDate) {
        const timeDifference = endDate.getTime() - startDate.getTime();
        return Math.ceil(timeDifference / (1000 * 3600 * 24));
    }

    function calculateWeekdaysOnly(startDate, endDate) {
        let count = 0;
        const currentDate = new Date(startDate);
        
        while (currentDate <= endDate) {
            const dayOfWeek = currentDate.getDay();
            // 0 = Sunday, 6 = Saturday
            if (dayOfWeek !== 0 && dayOfWeek !== 6) {
                count++;
            }
            currentDate.setDate(currentDate.getDate() + 1);
        }
        
        return count;
    }

    function showResult(message, isValid) {
        resultDisplay.textContent = message;
        
        if (isValid) {
            resultContainer.classList.add('highlight');
            // Remove highlight after animation
            setTimeout(() => {
                resultContainer.classList.remove('highlight');
            }, 500);
        } else {
            resultContainer.classList.remove('highlight');
        }
    }

    // Add keyboard shortcuts for better UX
    document.addEventListener('keydown', function(event) {
        // Ctrl/Cmd + R to reset dates to today/tomorrow
        if ((event.ctrlKey || event.metaKey) && event.key === 'r') {
            event.preventDefault();
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            startDateInput.value = formatDateForInput(today);
            endDateInput.value = formatDateForInput(tomorrow);
            calculateDays();
        }
        
        // Ctrl/Cmd + W to toggle weekend exclusion
        if ((event.ctrlKey || event.metaKey) && event.key === 'w') {
            event.preventDefault();
            excludeWeekendsCheckbox.checked = !excludeWeekendsCheckbox.checked;
            calculateDays();
        }
    });
}); 