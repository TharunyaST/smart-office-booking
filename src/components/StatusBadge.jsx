const StatusBadge = ({ status }) => {
    const getBadgeStyles = (status) => {
        switch (status) {
            case 'Available':
                return 'bg-green-100 text-green-800';
            case 'Booked':
            case 'Waiting':
                return 'bg-yellow-100 text-yellow-800';
            case 'Occupied':
            case 'Confirmed':
                return 'bg-blue-100 text-blue-800';
            case 'Cancelled':
                return 'bg-gray-100 text-gray-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getBadgeStyles(status)}`}>
            {status}
        </span>
    );
};

export default StatusBadge;
