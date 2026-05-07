import React from "react";

// Default export
export default function Just() {
    return <h3>This is the Just component</h3>;
}

// Named exports
export function Hey() {
    return <h4>Hey Component says Hi!</h4>;
}

export function Bye() {
    return <h4>Bye Component says Goodbye!</h4>;
}

// Constant export
export const version = "1.0";
