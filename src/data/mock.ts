
export const stats = [
    {
        title: 'Total Users',
        value: '1,248',
        trend: '+12%',
        icon: 'users',
        color: 'bg-blue-500',
    },
    {
        title: 'Revenue',
        value: '$24,500',
        trend: '+5.4%',
        icon: 'dollar-sign',
        color: 'bg-green-500',
    },
    {
        title: 'Orders',
        value: '312',
        trend: '-2%',
        icon: 'shopping-cart',
        color: 'bg-purple-500',
    },
    {
        title: 'Growth',
        value: '+12%',
        trend: '+1.2%',
        icon: 'trending-up',
        color: 'bg-orange-500',
    }
];

export const revenueData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
        {
            label: 'Revenue',
            data: [1200, 1900, 3000, 5000, 2300, 3400, 4500],
            borderColor: 'rgb(75, 192, 192)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            tension: 0.4,
            fill: true,
        },
    ],
};

export const ordersData = {
    labels: ['Electronics', 'Fashion', 'Home', 'Beauty'],
    datasets: [
        {
            label: 'Orders',
            data: [120, 80, 50, 62],
            backgroundColor: [
                'rgba(255, 99, 132, 0.6)',
                'rgba(54, 162, 235, 0.6)',
                'rgba(255, 206, 86, 0.6)',
                'rgba(75, 192, 192, 0.6)',
            ],
            borderWidth: 1,
        },
    ],
};

export const trafficData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
        {
            label: 'Visitors',
            data: [15000, 18000, 22000, 21000, 25000, 29000],
            borderColor: '#6366f1', // Indigo
            backgroundColor: 'rgba(99, 102, 241, 0.2)',
            tension: 0.3,
            fill: true,
        },
        {
            label: 'Page Views',
            data: [45000, 54000, 66000, 63000, 75000, 87000],
            borderColor: '#8b5cf6', // Violet
            backgroundColor: 'rgba(139, 92, 246, 0.2)',
            tension: 0.3,
            fill: true,
        },
    ],
};

export const deviceData = {
    labels: ['Desktop', 'Mobile', 'Tablet'],
    datasets: [
        {
            data: [60, 35, 5],
            backgroundColor: [
                '#3b82f6', // Blue
                '#ef4444', // Red
                '#f59e0b', // Amber
            ],
            hoverOffset: 4
        }
    ]
};

export const recentUsers = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active', joined: '2023-10-01', avatar: 'https://i.pravatar.cc/150?u=1' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User', status: 'Inactive', joined: '2023-10-05', avatar: 'https://i.pravatar.cc/150?u=2' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', role: 'Editor', status: 'Active', joined: '2023-10-10', avatar: 'https://i.pravatar.cc/150?u=3' },
    { id: 4, name: 'Diana Prince', email: 'diana@example.com', role: 'User', status: 'Pending', joined: '2023-10-12', avatar: 'https://i.pravatar.cc/150?u=4' },
    { id: 5, name: 'Evan Wright', email: 'evan@example.com', role: 'User', status: 'Active', joined: '2023-10-15', avatar: 'https://i.pravatar.cc/150?u=5' },
    { id: 6, name: 'Fiona Gallagher', email: 'fiona@example.com', role: 'User', status: 'Active', joined: '2023-10-18', avatar: 'https://i.pravatar.cc/150?u=6' },
    { id: 7, name: 'George Martin', email: 'george@example.com', role: 'User', status: 'Active', joined: '2023-10-20', avatar: 'https://i.pravatar.cc/150?u=7' },
    { id: 8, name: 'Hannah Abbott', email: 'hannah@example.com', role: 'Editor', status: 'Pending', joined: '2023-10-22', avatar: 'https://i.pravatar.cc/150?u=8' },
    { id: 9, name: 'Ian Malcolm', email: 'ian@example.com', role: 'User', status: 'Inactive', joined: '2023-10-25', avatar: 'https://i.pravatar.cc/150?u=9' },
    { id: 10, name: 'Jane Doe', email: 'jane@example.com', role: 'Admin', status: 'Active', joined: '2023-10-28', avatar: 'https://i.pravatar.cc/150?u=10' },
];

export const orders = [
    { id: '#ORD-7829', customer: 'Alice Johnson', amount: '$120.50', status: 'Completed', date: '2023-10-25', items: 3 },
    { id: '#ORD-7830', customer: 'Bob Smith', amount: '$85.00', status: 'Pending', date: '2023-10-26', items: 1 },
    { id: '#ORD-7831', customer: 'Charlie Brown', amount: '$320.00', status: 'Completed', date: '2023-10-26', items: 5 },
    { id: '#ORD-7832', customer: 'Diana Prince', amount: '$45.99', status: 'Processing', date: '2023-10-27', items: 2 },
    { id: '#ORD-7833', customer: 'Evan Wright', amount: '$210.25', status: 'Cancelled', date: '2023-10-27', items: 4 },
    { id: '#ORD-7834', customer: 'Fiona Gallagher', amount: '$65.50', status: 'Completed', date: '2023-10-28', items: 2 },
    { id: '#ORD-7835', customer: 'George Martin', amount: '$999.00', status: 'Completed', date: '2023-10-29', items: 1 },
    { id: '#ORD-7836', customer: 'Hannah Abbott', amount: '$12.00', status: 'Pending', date: '2023-10-29', items: 1 },
];
