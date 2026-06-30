import React from 'react';
import ExeDashIndividualOrders from './ExeDashIndividualOrders';
import { useQuery } from '@tanstack/react-query';
import { getOrders } from '../../api/orderApi';

export default function ExeRecentOrders() {
  // const ordersList = [
  //   { title: 'Company Incorporation', client: 'Rajesh Kumar', date: '2026-06-05', status: 'Pending', colors: { bg: '#fff4eb', text: '#ff9933' } },
  //   { title: 'GST Registration', client: 'Priya Sharma', date: '2026-06-04', status: 'Review', colors: { bg: '#f3ebff', text: '#a855f7' } },
  //   { title: 'Trademark Registration', client: 'Arjun Mehta', date: '2026-06-03', status: 'Progress', colors: { bg: '#e8f0fe', text: '#1a73e8' } },
  //   { title: 'ISO Certification', client: 'Sneha Reddy', date: '2026-05-28', status: 'Completed', colors: { bg: '#e6f4ea', text: '#137333' } }
  // ];

  const statusColors = {
  Pending: {
    bg: "#FFF4E5",
    text: "#F59E0B",
  },
  Review: {
    bg: "#F3E8FF",
    text: "#9333EA",
  },
  Processing: {
    bg: "#DBEAFE",
    text: "#2563EB",
  },
  Completed: {
    bg: "#DCFCE7",
    text: "#16A34A",
  },
  Rejected: {
    bg: "#FEE2E2",
    text: "#DC2626",
  },
};

  const {data:ordersList,isLoading,} = useQuery({
    queryKey:["orders"],
    queryFn:getOrders
  })

  if(isLoading) {
    return <p>Loading...</p>
  }

  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      width: '100%'
    }}>
      <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#113360' }}>Recent Orders</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {ordersList.map((order, idx) => (
          <ExeDashIndividualOrders 
            key={idx} 
            title={order?.service} 
            client={order?.fullName} 
            date={new Date(order.createdAt).toISOString().split("T")[0]} 
            status={order?.status} 
            statusColors={statusColors[order.status]} 
          />
        ))}
      </div>
    </div>
  );
}