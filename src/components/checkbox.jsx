import React, { useState } from 'react';
const Checkbox = () => {
    const [checked, setChecked] = useState(true);
    let msg = '';

    if (checked) {
        msg = 'Checked';
    } else {
        msg = 'Unchecked';
    }

    return (
        <div style={{ textAlign: 'center' }}>
            <input type='checkbox' defaultChecked={checked}
                onChange={() => {
                    setChecked(!checked);
                }} />
            <h1>
                The box is <b className=' display-4'>{msg}!</b>
            </h1>
        </div>
    );
};
export default Checkbox;