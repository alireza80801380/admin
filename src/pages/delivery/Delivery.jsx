import React from 'react';
import DeliveryTable from './DeliveryTable';
import DeliverModal from './DeliverModal';

const Delivery = () => {
    return (
        <div id="manage_deliveries_section" className="manage_deliveries_section main_section">
            <h4 className="text-center my-3">مدیریت نحوه ارسال</h4>
            <div className="row justify-content-between">
                <div className="col-10 col-md-6 col-lg-4">
                    <div className="input-group mb-3" style={{direction: "ltr"}}>
                        <input type="text" className="form-control" placeholder="قسمتی از عنوان را وارد کنید"/>
                        <span className="input-group-text" >جستجو</span>
                    </div>
                </div>
                <div className="col-2 col-md-6 col-lg-4 d-flex flex-column align-items-end">
                    <button className="btn btn-success d-flex justify-content-center align-items-center" data-bs-toggle="modal" data-bs-target="#add_delivery_modal">
                        <i className="fas fa-plus text-light"></i>
                    </button>
                </div>
            </div>
            <DeliveryTable/>
        </div>
    );
};

export default Delivery;