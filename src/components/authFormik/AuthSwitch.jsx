import { FastField } from 'formik';
import React from 'react';

const AuthSwitch = ({ label, name, type}) => {
    return (
        <>
        <FastField name={name}>
            {({ field }) => {
                return (
                    <div className="flex items-center mb-4">
                        <input
                            {...field}
                            type={type}
                            id="remember_me"
                            className="w-4 h-4 text-cyan-600 bg-gray-100 border-gray-300 rounded focus:ring-cyan-500 mx-2"
                            name={name}
                        />
                        <label
                            htmlFor="remember_me"
                            className="ml-2 text-sm text-gray-900"
                        >
                            {label}
                        </label>
                    </div>
                );
            }}
        </FastField>
        </>
    );
};

export default AuthSwitch;