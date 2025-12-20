import { Redirect, Slot } from 'expo-router';
import React from 'react';

const _Layout = () => {
    const idAuthenticated = true;

    if(!idAuthenticated) return <Redirect href='/sign-in'/>
    return <Slot/>
}
export default _Layout