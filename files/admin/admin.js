document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Tab Switching Logic ---
    const navItems = document.querySelectorAll('.nav-links li');
    const contentSections = document.querySelectorAll('.content-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active classes
            navItems.forEach(nav => nav.classList.remove('active'));
            contentSections.forEach(sec => sec.classList.remove('active-section'));
            
            // Add active class to clicked nav
            item.classList.add('active');
            
            // Show corresponding section
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active-section');
        });
    });

    // --- 2. Mock Data for Users ---
    const usersData = [
        { id: '#U-1001', username: 'ProGamer99', email: 'pro@example.com', status: 'Active', winRate: '56%' },
        { id: '#U-1002', username: 'CardMaster', email: 'master@example.com', status: 'In Game', winRate: '62%' },
        { id: '#U-1003', username: 'ToxicPlayer', email: 'toxic@example.com', status: 'Banned', winRate: '30%' },
        { id: '#U-1004', username: 'UnoKing', email: 'king@example.com', status: 'Active', winRate: '71%' },
        { id: '#U-1005', username: 'Newbie123', email: 'new@example.com', status: 'Active', winRate: '12%' }
    ];

    const usersTableBody = document.getElementById('usersTableBody');

    // Render Users
    function renderUsersTable(users) {
        if(!usersTableBody) return;
        usersTableBody.innerHTML = ''; 

        users.forEach(user => {
            let statusClass = '';
            if (user.status === 'Active') statusClass = 'status-active';
            else if (user.status === 'In Game') statusClass = 'status-ingame';
            else if (user.status === 'Banned') statusClass = 'status-banned';

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${user.id}</td>
                <td><strong>${user.username}</strong></td>
                <td>${user.email}</td>
                <td><span class="status-badge ${statusClass}">${user.status}</span></td>
                <td>${user.winRate}</td>
                <td>
                    <button class="action-btn edit-btn" title="Edit">✏️</button>
                    <button class="action-btn toggle-ban-btn" title="${user.status === 'Banned' ? 'Unban' : 'Ban'}">
                        ${user.status === 'Banned' ? '✅' : '🚫'}
                    </button>
                </td>
            `;
            usersTableBody.appendChild(tr);
        });
    }

    renderUsersTable(usersData);

    // --- 3. Mock Data for Rooms ---
    const roomsData = [
        { id: 'ROOM-A8X2', host: 'ProGamer99', players: '4/4', status: 'Playing', mode: 'Classic' },
        { id: 'ROOM-B1Y9', host: 'UnoKing', players: '2/4', status: 'Waiting', mode: 'Fast Play' },
        { id: 'ROOM-C9Z3', host: 'CardMaster', players: '3/4', status: 'Waiting', mode: 'Classic' }
    ];

    const roomsGridContainer = document.getElementById('roomsGridContainer');

    // Render Rooms
    function renderRooms(rooms) {
        if(!roomsGridContainer) return;
        roomsGridContainer.innerHTML = '';

        rooms.forEach(room => {
            const isPlaying = room.status === 'Playing';
            const statusClass = isPlaying ? 'status-playing' : 'status-waiting';
            
            const card = document.createElement('div');
            card.className = 'room-card';
            card.innerHTML = `
                <div class="room-header">
                    <span class="room-id">${room.id}</span>
                    <span class="room-status ${statusClass}">
                        ${isPlaying ? '🔴' : '🟢'} ${room.status}
                    </span>
                </div>
                <div class="room-details">
                    <p>Host: <strong>${room.host}</strong></p>
                    <p>Players: <strong>${room.players}</strong></p>
                    <p>Mode: <strong>${room.mode}</strong></p>
                </div>
                <div class="room-actions">
                    <button class="btn-spectate">👁️ Spectate</button>
                    <button class="btn-close-room">Force Close</button>
                </div>
            `;
            roomsGridContainer.appendChild(card);
        });
    }

    renderRooms(roomsData);
    
    // Update Dashboard Room count dynamically
    const dashActiveMatches = document.getElementById('dashActiveMatches');
    if(dashActiveMatches) dashActiveMatches.innerText = roomsData.length;

    // Logout Event
    const logoutBtn = document.getElementById('logoutBtn');
    if(logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            alert('Logging out of Admin Panel...');
        });
    }
});
