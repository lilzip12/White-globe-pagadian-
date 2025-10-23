// FIX: Import React to resolve 'Cannot find namespace JSX' error.
import React from 'react';

export interface Service {
  icon: JSX.Element;
  title: string;
  description: string;
}

export interface BookingDetails {
  name: string;
  contact: string;
  address: string;
  service: string;
  date: string;
  details: string;
}
