import { useEffect, useState } from "react";
import { ItemList } from "./ItemList";
import { useParams } from "react-router-dom";
import { fetchFromFirebase } from "../utils/fetchFromFirebase";
import SearchComponent from "./Searcher";

const ItemListContainer = () => {
    const [datos, setDatos] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const { categoryId } = useParams();

    const searcher = (e) => {
        setSearch(e.target.value);
    };
    useEffect(() => {
        setLoading(true);
        setError(false);
        fetchFromFirebase(categoryId)
            .then((result) => setDatos(result))
            .catch((e) => {
                console.log(e);
                setError(true);
            })
            .finally(() => setLoading(false));
    }, [categoryId]);

    useEffect(() => {
        return () => {
            setDatos([]);
        };
    }, []);

    const results =
        search == ""
            ? datos
            : datos.filter((dato) =>
                  dato.name.toLowerCase().includes(search.toLocaleLowerCase())
              );

    return (
        <>
            {SearchComponent(search, searcher)}

            <ItemList items={results} loading={loading} error={error} />
        </>
    );
};

export default ItemListContainer;
