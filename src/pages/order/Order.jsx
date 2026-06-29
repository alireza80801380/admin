import React from 'react';
import OrderTable from './OrderTable';
import OrderModal from './OrderModal';
import OrderDetailes from './OrderDetailes';

const Order = () => {
    return (
        <div id="manage_orders_section" className="manage_orders_section main_section">
            <h4 className="text-center my-3">مدیریت سفارشات</h4>
            <OrderTable/>
        </div>
    );
};

export default Order;