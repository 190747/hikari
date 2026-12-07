import { Link, useParams, useLocation } from "react-router-dom";
import { EcosystemService } from "../../services/hikariEcosystemService";
import { STORE_BASE } from "./storeConfig";
import OrderTicket from "./OrderTicket";

export default function OrderSuccessPage() {
  const { id } = useParams();
  const location = useLocation();
  const pedido = location.state?.pedido || EcosystemService.getPedidos().find((p) => p.id === id);

  if (!pedido) {
    return (
      <section className="st-section st-center">
        <p className="st-empty">No encontramos ese pedido.</p>
        <Link to={STORE_BASE} className="st-btn">Volver a la tienda</Link>
      </section>
    );
  }

  return (
    <section className="st-section st-center" style={{ paddingTop: "1.2rem", paddingBottom: "3rem" }}>
      <div className="st-success-hanko">光</div>
      <h1 className="st-title" style={{ marginBottom: "0.4rem" }}>¡Compra realizada con éxito!</h1>
      <p style={{ color: "#64748b", maxWidth: "540px", margin: "0 auto 1rem", fontSize: "0.95rem" }}>
        Hemos registrado tu pago exitosamente y generado tu comprobante oficial de orden.
        Enviaremos el seguimiento de paquetería a <b>{pedido.correo}</b>.
      </p>

      {/* TICKET FORMAL CON LA ORDEN DE COMPRA */}
      <OrderTicket pedido={pedido} />
    </section>
  );
}
