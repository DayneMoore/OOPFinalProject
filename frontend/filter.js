//This event handles the filtering section for the admin reservation page. 
document.addEventListener('DOMContentLoaded', () => {
    const filterDropdown = document.getElementById('statusFilter');
    const tableRows = document.querySelectorAll('#reservationsTable tbody tr');

    if (filterDropdown) {
        filterDropdown.addEventListener('change', () => {
            const selectedStatus = filterDropdown.value.toLowerCase();

            tableRows.forEach(row => {
                const rowStatus = row.getAttribute('data-status').toLowerCase();
                
                if (selectedStatus === "" || selectedStatus === "all" || rowStatus === selectedStatus) {
                    row.style.display = ""; // Show row
                } else {
                    row.style.display = "none"; // Hide row
                }
            });
        });
    }
});