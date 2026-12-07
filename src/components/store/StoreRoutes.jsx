import { Routes, Route, Navigate } from "react-router-dom";
import StoreHeader from "./StoreHeader";
import CatalogPage from "./CatalogPage";
import ProductPage from "./ProductPage";
import CartPage from "./CartPage";
import CheckoutPage from "./CheckoutPage";
import OrderSuccessPage from "./OrderSuccessPage";
import MyOrdersPage from "./MyOrdersPage";
import HikariFooter from "../common/HikariFooter";
import { STORE_BASE } from "./storeConfig";
import "./Store.css";

export default function StoreRoutes() {
  return (
    <div className="st">
      <StoreHeader />
      <main className="st-main">
        <Routes>
          <Route index element={<CatalogPage />} />
          <Route path="ropa" element={<CatalogPage initialCategory="ropa" />} />
          <Route path="k-pop" element={<CatalogPage initialCategory="k-pop" />} />
          <Route path="anime-manga" element={<CatalogPage initialCategory="anime-manga" />} />
          <Route path="dulces" element={<CatalogPage initialCategory="dulces" />} />
          <Route path="accesorios" element={<CatalogPage initialCategory="accesorios" />} />
          <Route path="producto/:id" element={<ProductPage />} />
          <Route path="carrito" element={<CartPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="pedido/:id" element={<OrderSuccessPage />} />
          <Route path="mis-pedidos" element={<MyOrdersPage />} />
          <Route path="perfil" element={<Navigate to="/perfil" replace />} />
          <Route path="*" element={<Navigate to={STORE_BASE} replace />} />
        </Routes>
      </main>
      <HikariFooter />
    </div>
  );
}
