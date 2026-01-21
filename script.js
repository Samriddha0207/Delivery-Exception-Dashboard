const form = document.querySelector('#exception-form');
const tableBody = document.querySelector('#table-body');
const filterType = document.querySelector('#filter-type');
const filterStatus = document.querySelector('#filter-status');

form.addEventListener('submit', function(event) 
{
    event.preventDefault(); 

    const deliveryId = document.querySelector('#delivery-id').value;
    const customerName = document.querySelector('#customer-name').value;
    const issueType = document.querySelector('#issue-type').value;
    const priority = document.querySelector('input[name="priority"]:checked').value;
    const notes = document.querySelector('#notes').value;

    addTableRow(deliveryId, customerName, issueType, priority, notes);
    
    form.reset();
});

function addTableRow(id, name, type, priority, notes) 
{
    const row = document.createElement('tr');
    row.classList.add('exception-row');
    row.setAttribute('data-type', type);
    row.setAttribute('data-status', 'Open'); 

    if (priority === 'High') 
        {
        row.style.color = "red";
        row.style.fontWeight = "bold";
    }

    row.innerHTML = `
        <td>${id}</td>
        <td>${name}</td>
        <td>${type}</td>
        <td>${priority}</td>
        <td class="status-cell">Open</td>
        <td>
            <button class="resolve-btn">Resolve</button>
            <button class="delete-btn">Delete</button>
        </td>
    `;

    const resolveBtn = row.querySelector('.resolve-btn');
    const deleteBtn = row.querySelector('.delete-btn');

    resolveBtn.addEventListener('click', function() 
    {
        row.setAttribute('data-status', 'Resolved');
        row.querySelector('.status-cell').textContent = 'Resolved';
        
        row.style.backgroundColor = "#e8f5e9"; 
        row.style.opacity = "0.6";
    });

    deleteBtn.addEventListener('click', function() 
    {
        if (confirm("Delete this issue?")) 
            { 
            row.remove(); 
        }
    });

    tableBody.appendChild(row); 
}

function applyFilters() 
{
    const selectedType = filterType.value;
    const selectedStatus = filterStatus.value;
    const rows = document.querySelectorAll('.exception-row');

    rows.forEach(row => {
        const rowType = row.getAttribute('data-type');
        const rowStatus = row.getAttribute('data-status');

        const typeMatch = (selectedType === 'all' || rowType === selectedType);
        const statusMatch = (selectedStatus === 'all' || rowStatus === selectedStatus);

        if (typeMatch && statusMatch) 
            {
            row.style.display = ""; 
        } else {
            row.style.display = "none"; 
        }
    });
}

filterType.addEventListener('change', applyFilters);
filterStatus.addEventListener('change', applyFilters);