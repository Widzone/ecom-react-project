import axios from 'axios';
import { useState, useEffect} from 'react';
import { Header } from '../../components/Header.jsx';
import { OrdersHeader } from './OrdersHeader.jsx';
import { OrdersDetailsGrid } from './OrdersDetailsgrid.jsx';
import './OrdersPage.css';

export function OrdersPage({ cart }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get('/api/orders?expand=products')
      .then((response) => {
        setOrders(response.data);
      });
  }, []);

  return (
    <>
      <title>Orders</title>

      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          {orders.map((order) => {
            return (
              <div key={order.id} className="order-container">

                <OrdersHeader order={order} />

                <OrdersDetailsGrid order={order} />
              </div>
            )
          })}
        </div>
      </div>
    </>
  );
}