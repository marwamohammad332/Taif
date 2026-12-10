import { createBrowserRouter } from "react-router";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import ErrorPage from "./pages/ErroPage/ErrorPage";
import Login from "./pages/Login/Login";
import OrderConfermation from "./pages/OrderConfermation/OrderConfermation";
import ProductDetails from "./pages/Product/ProductDetails";
import ProfileInfo from "./pages/Profile/ProfileInfo";
import ProfileMyOrder from "./pages/Profile/ProfileMyOrder";
import Register from "./pages/Register/Register";
import ResetPassword from "./pages/ResetPassword/ResetPassword";
import SearchResult from "./pages/SearchResult/SearchResult";
import SendCode from "./pages/SendCode/SendCode";
import Mainlayout from "./layOuts/MainLayOut";
import AuthLayout from "./layOuts/AuthLayout";
import ProtectedRouter from "./ProtectedRouter";
import ProfileLayout from "./pages/Profile/ProfileLayout";
import WishList from "./pages/Profile/WishList";
import ProtectedOrder from "./pages/ProtectedOrder";
import CategoriesPage from "./pages/CategoriesPage/CategoriesPage";
import ProductsByCategoriy from "./pages/Category/ProductsByCategoriy";



const router = createBrowserRouter([
    {
        path: "/",
        element: <Mainlayout />,
        children: [
            {
                index: true,
                element: <Home />
            }, {
                path: 'Category/:id',
                element: <ProductsByCategoriy />
            }, {
                path: 'CategoriesPage',
                element: <CategoriesPage />
            }, {
                path: 'ErrorPage',
                element: <ErrorPage />
            },  {
                path: 'Products/:id',
                element: <ProductDetails />
            }, {
                path: 'SearchResult',
                element: <SearchResult />
            }, {
                element: <ProtectedRouter />,
                children: [
                    {
                        path: 'Cart',
                        element: <Cart />,
                    }, {
                        path: 'Checkout',
                        element: <Checkout />
                    }, {
                        path: "OrderConfermation",
                        element: (
                            <ProtectedOrder>
                                <OrderConfermation />
                            </ProtectedOrder>
                        ),
                    }, {
                        path: 'Profile',
                        element: <ProfileLayout />,
                        children: [
                            { index: true, element: <ProfileInfo /> },
                            { path: 'Orders', element: <ProfileMyOrder /> },
                            { path: 'WishList', element: <WishList /> },
                        ]
                    }
                ]
            }
        ]
    },
    {
        element: <AuthLayout />,
        children: [
            {
                path: '/Login',
                element: <Login />
            }, {
                path: '/Register',
                element: <Register />
            }, {
                path: '/SendCode',
                element: <SendCode />
            }, {
                path: '/ResetPassword',
                element: <ResetPassword />
            }
        ]
    }

]);

export default router;