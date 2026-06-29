import React from 'react';
import BrandTable from './BrandTable';

const Brand = () => {
    return (
        <div id="manage_brand_section" className="manage_brand_section main_section">
            <h4 className="text-center my-3">مدیریت برند ها</h4>
            <BrandTable/>
        </div>
    );
};

export default Brand;