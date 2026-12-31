import { Product } from "./Item";
import Loader from "./Loader";
import { ContMainCards } from "../styles/components/ItemListContainer.Elements";

export const ItemList = ({ items, loading = true, error = false }) => {
    return (
        <ContMainCards>
            {items.length > 0 ? (
                items.map((item) => <Product key={item.id} {...item} />)
            ) : loading ? (
                <Loader />
            ) : (
                <p>
                    {error
                        ? "No pudimos cargar los productos. Intentá de nuevo más tarde."
                        : "No hay productos para mostrar."}
                </p>
            )}
        </ContMainCards>
    );
};
