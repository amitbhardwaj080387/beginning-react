import { useRouteError } from "react-router-dom";
const Error = () => {
  const err = useRouteError();
  console.log(err);
  const status = err ? err.status || "Error" : 404;
  const message = err
    ? err.statusText || err.message || "Unexpected error"
    : "Page Not Found";
  return (
    <div className="err">
      <h1>Oops !!!</h1>
      <h2>Something went wrong!!</h2>
      <h3>
        {status} : {message}
      </h3>
    </div>
  );
};
export default Error;
