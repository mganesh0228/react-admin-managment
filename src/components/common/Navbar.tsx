import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { signInWithGoogle, signOutUser } from "../../services/firebase";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { syncUser, logout as logoutAction } from "../../store/slices/authSlice";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

/**
 * Navbar connects to firebase auth and our Redux authSlice.
 * When user signs in with Google we sync to json-server via syncUser thunk.
 */
const Navbar: React.FC = () => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((s) => s.auth);
  const cartCount = useAppSelector((s) => s.cart.items.reduce((acc, i) => acc + i.qty, 0));
  const wishlistCount = useAppSelector((s) => s.wishlist.items.length);

  const handleSignIn = async () => {
    try {
      const fbUser = await signInWithGoogle();
      const payload = {
        uid: fbUser.uid,
        name: fbUser.displayName || "Anonymous",
        email: fbUser.email || "",
        photoURL: fbUser.photoURL || "",
        role: "user",
        addresses: [],
        wishlist: [],
        cart: [],
      };
      // sync to json-server and store in Redux
      dispatch(syncUser(payload));
    } catch (err) {
      console.error("Sign in failed", err);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutUser();
      dispatch(logoutAction());
    } catch (err) {
      console.error("Sign out failed", err);
    }
  };

  const isLoggedIn = !!auth.user;

  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar>
        <Typography variant="h6" component={RouterLink} to="/" sx={{ color: 'inherit', textDecoration: 'none', flexGrow: 1 }}>
          React<span style={{ color: '#4f46e5' }}>Admin</span>
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button component={RouterLink} to="/wishlist" startIcon={<Badge badgeContent={wishlistCount} color="error"><FaUserCircle /></Badge>}>
            Wishlist
          </Button>

          <Button component={RouterLink} to="/cart" startIcon={<Badge badgeContent={cartCount} color="primary"><FaUserCircle /></Badge>}>
            Cart
          </Button>

          {isLoggedIn ? (
            <>
              <Button component={RouterLink} to="/dashboard" startIcon={auth.user?.photoURL ? <img src={auth.user.photoURL} alt="avatar" style={{ width: 28, height: 28, borderRadius: '50%' }} /> : undefined}>
                {auth.user?.name || 'My Account'}
              </Button>
              <Button onClick={handleSignOut} variant="outlined" color="inherit">Logout</Button>
            </>
          ) : (
            <Button onClick={handleSignIn} variant="contained" color="primary">Sign in with Google</Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
