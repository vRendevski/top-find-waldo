import { useEffect, useState } from "react";

interface UseFetchState {
  data: unknown,
  error: unknown,
  loading: boolean
}

const initialState: UseFetchState = {
  data: null,
  error: null,
  loading: true 
}

export default function useFetch(url: string, method: string = "GET", body?: object) {
  const [ state, setState ] = useState(initialState);

  useEffect(() => {
    const abortController = new AbortController();

    async function doFetch(){
      const response = await fetch(url, { 
        signal: abortController.signal,
        method,
        body: JSON.stringify(body), 
        headers: { "Content-Type": body ? "application/json" : "application/text" } 
      });

      const responseData = await response.json();

      if(!response.ok) {
        setState({ data: null, error: responseData, loading: false });
        return;
      }

      setState({ data: responseData, error: null, loading: false });
    }
    doFetch();
    return () => abortController.abort();
  }, [url, method, body])

  const { data, error, loading } = state;
  return [ data, error, loading ];
}