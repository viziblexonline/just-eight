import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CatalogProvider } from './context/CatalogContext'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { Layout } from './components/layout/Layout'
import { AdminLayout } from './components/admin/AdminLayout'

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage })),
)
const ShopPage = lazy(() =>
  import('./pages/ShopPage').then((m) => ({ default: m.ShopPage })),
)
const AudiencePage = lazy(() =>
  import('./pages/ListingPages').then((m) => ({ default: m.AudiencePage })),
)
const CollectionsPage = lazy(() =>
  import('./pages/ListingPages').then((m) => ({ default: m.CollectionsPage })),
)
const NewArrivalsPage = lazy(() =>
  import('./pages/ListingPages').then((m) => ({ default: m.NewArrivalsPage })),
)
const SalePage = lazy(() =>
  import('./pages/ListingPages').then((m) => ({ default: m.SalePage })),
)
const SizeGuidePage = lazy(() =>
  import('./pages/SizeGuidePage').then((m) => ({ default: m.SizeGuidePage })),
)
const TrackOrderPage = lazy(() =>
  import('./pages/TrackOrderPage').then((m) => ({ default: m.TrackOrderPage })),
)
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({
    default: m.ProductDetailPage,
  })),
)
const CartPage = lazy(() =>
  import('./pages/CartPage').then((m) => ({ default: m.CartPage })),
)
const WishlistPage = lazy(() =>
  import('./pages/WishlistPage').then((m) => ({ default: m.WishlistPage })),
)
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })),
)
const OrderConfirmationPage = lazy(() =>
  import('./pages/OrderConfirmationPage').then((m) => ({
    default: m.OrderConfirmationPage,
  })),
)
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
)
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
)
const FAQPage = lazy(() =>
  import('./pages/FAQPage').then((m) => ({ default: m.FAQPage })),
)
const PrivacyPage = lazy(() =>
  import('./pages/PolicyPage').then((m) => ({ default: m.PrivacyPage })),
)
const ReturnsPage = lazy(() =>
  import('./pages/PolicyPage').then((m) => ({ default: m.ReturnsPage })),
)
const ShippingPage = lazy(() =>
  import('./pages/PolicyPage').then((m) => ({ default: m.ShippingPage })),
)
const TermsPage = lazy(() =>
  import('./pages/PolicyPage').then((m) => ({ default: m.TermsPage })),
)
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)
const LoginPage = lazy(() =>
  import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })),
)
const SignupPage = lazy(() =>
  import('./pages/SignupPage').then((m) => ({ default: m.SignupPage })),
)
const AccountPage = lazy(() =>
  import('./pages/AccountPage').then((m) => ({ default: m.AccountPage })),
)
const AuthCallbackPage = lazy(() =>
  import('./pages/AuthCallbackPage').then((m) => ({
    default: m.AuthCallbackPage,
  })),
)
const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({
    default: m.AdminDashboardPage,
  })),
)
const AdminProductsPage = lazy(() =>
  import('./pages/admin/AdminProductsPage').then((m) => ({
    default: m.AdminProductsPage,
  })),
)
const AdminProductFormPage = lazy(() =>
  import('./pages/admin/AdminProductFormPage').then((m) => ({
    default: m.AdminProductFormPage,
  })),
)
const AdminOrdersPage = lazy(() =>
  import('./pages/admin/AdminOrdersPage').then((m) => ({
    default: m.AdminOrdersPage,
  })),
)
const AdminCategoriesPage = lazy(() =>
  import('./pages/admin/AdminCategoriesPage').then((m) => ({
    default: m.AdminCategoriesPage,
  })),
)

function RouteFallback() {
  return (
    <div className="route-fallback" role="status" aria-live="polite">
      <span className="route-fallback-bar" />
      Loading
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <CatalogProvider>
        <CartProvider>
          <WishlistProvider>
            <BrowserRouter>
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route element={<Layout />}>
                    <Route index element={<HomePage />} />
                    <Route path="shop" element={<ShopPage />} />
                    <Route path="men" element={<AudiencePage audience="men" />} />
                    <Route path="women" element={<AudiencePage audience="women" />} />
                    <Route path="kids" element={<AudiencePage audience="kids" />} />
                    <Route path="new-arrivals" element={<NewArrivalsPage />} />
                    <Route path="collections" element={<CollectionsPage />} />
                    <Route path="sale" element={<SalePage />} />
                    <Route path="size-guide" element={<SizeGuidePage />} />
                    <Route path="track-order" element={<TrackOrderPage />} />
                    <Route path="product/:slug" element={<ProductDetailPage />} />
                    <Route path="cart" element={<CartPage />} />
                    <Route path="wishlist" element={<WishlistPage />} />
                    <Route path="checkout" element={<CheckoutPage />} />
                    <Route
                      path="order-confirmation/:orderId"
                      element={<OrderConfirmationPage />}
                    />
                    <Route path="login" element={<LoginPage />} />
                    <Route path="signup" element={<SignupPage />} />
                    <Route path="account" element={<AccountPage />} />
                    <Route path="auth/callback" element={<AuthCallbackPage />} />
                    <Route path="about" element={<AboutPage />} />
                    <Route path="contact" element={<ContactPage />} />
                    <Route path="faq" element={<FAQPage />} />
                    <Route path="shipping" element={<ShippingPage />} />
                    <Route path="returns" element={<ReturnsPage />} />
                    <Route path="privacy" element={<PrivacyPage />} />
                    <Route path="terms" element={<TermsPage />} />
                    <Route path="home" element={<Navigate to="/" replace />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Route>

                  <Route path="admin" element={<AdminLayout />}>
                    <Route index element={<AdminDashboardPage />} />
                    <Route path="products" element={<AdminProductsPage />} />
                    <Route path="products/new" element={<AdminProductFormPage />} />
                    <Route
                      path="products/:productId"
                      element={<AdminProductFormPage />}
                    />
                    <Route path="orders" element={<AdminOrdersPage />} />
                    <Route path="categories" element={<AdminCategoriesPage />} />
                  </Route>
                </Routes>
              </Suspense>
            </BrowserRouter>
          </WishlistProvider>
        </CartProvider>
      </CatalogProvider>
    </AuthProvider>
  )
}
