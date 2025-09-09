import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import { Pencil, Check, X } from "lucide-react"; // ✅ icons

function Profile() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fmtCurrency = useMemo(
    () =>
      new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
      }),
    []
  );

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/auth/profile", {
        withCredentials: true,
      });
      setUser(res.data.user);
    } catch (err) {
      router.push("/login");
    } finally {
      setLoading(false);
    }
  };

  const updateField = async (field, value) => {
    try {
      const res = await axios.put(
        "http://localhost:5000/auth/update-profile",
        { [field]: value },
        { withCredentials: true }
      );
      setUser(res.data.user); // assume backend returns updated user
    } catch (err) {
      alert("Update failed!");
      console.error(err);
    }
  };

  const handleLogout = async () => {
    await axios.post("http://localhost:5000/auth/logout", {}, { withCredentials: true });
    router.push("/login");
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading profile...</p>;
  if (!user) return null;

  const id = user._id || user.id || "—";
  const cart = Array.isArray(user.cart) ? user.cart : [];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">👤 Profile</h2>

        <div className="space-y-3">
          <InfoRow label="User ID" value={id} readOnly />
          <InfoRow
            label="Name"
            value={user.name || "—"}
            field="name"
            onSave={updateField}
          />
          <InfoRow
            label="Email"
            value={user.email || "—"}
            field="email"
            onSave={updateField}
          />
          <InfoRow
            label="Phone"
            value={user.phone || "—"}
            field="phone"
            onSave={updateField}
          />
          <InfoRow
            label="Address"
            value={user.address || "—"}
            field="address"
            onSave={updateField}
            multiline
          />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            onClick={fetchProfile}
            className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 py-2 rounded-lg font-semibold transition"
          >
            Refresh
          </button>
          <button
            onClick={handleLogout}
            className="w-full bg-gray-800 hover:bg-black text-white py-2 rounded-lg font-semibold transition"
          >
            Logout
          </button>
        </div>

        <div className="my-6 h-px bg-gray-200" />

        <h3 className="text-xl font-semibold mb-3 text-center">🛒 Your Cart</h3>
        {cart.length === 0 ? (
          <p className="text-gray-600 text-center">Your cart is empty.</p>
        ) : (
          <ul className="divide-y">
            {cart.map((item, idx) => {
              const p = item?.product || {};
              const name = p?.name || "Product";
              const qty = item?.quantity ?? 1;
              const price =
                typeof p?.price === "number" ? fmtCurrency.format(p.price) : "—";
              const subtotal =
                typeof p?.price === "number" ? fmtCurrency.format(p.price * qty) : "—";

              return (
                <li key={idx} className="py-3 flex items-center justify-between">
                  <div>
                    <p className="font-medium">{name}</p>
                    <p className="text-sm text-gray-500">
                      Price: {price} · Qty: {qty}
                    </p>
                  </div>
                  <p className="font-semibold">{subtotal}</p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

/**
 * InfoRow component:
 * - readOnly=true → no edit icon
 * - otherwise shows ✏️ Pencil → switches to input
 */
function InfoRow({ label, value, field, onSave, readOnly = false, multiline = false }) {
  const [editMode, setEditMode] = useState(false);
  const [draft, setDraft] = useState(value);

  const handleSave = () => {
    if (onSave && draft !== value) onSave(field, draft);
    setEditMode(false);
  };

  const handleCancel = () => {
    setDraft(value);
    setEditMode(false);
  };

  return (
    <div>
      <p className="block text-gray-700 text-sm mb-1">{label}</p>
      {!editMode ? (
        <div className="flex items-center justify-between border border-gray-200 rounded-lg px-3 py-2">
          <p className="text-gray-900 flex-1">{value}</p>
          {!readOnly && (
            <button
              className="ml-2 text-gray-400 hover:text-pink-600 transition"
              onClick={() => setEditMode(true)}
            >
              <Pencil size={18} />
            </button>
          )}
        </div>
      ) : (
        <div className="flex items-center border border-gray-300 rounded-lg px-2 py-1">
          {multiline ? (
            <textarea
              className="flex-1 p-2 outline-none"
              rows="2"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
          ) : (
            <input
              className="flex-1 p-2 outline-none"
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
          )}
          <div className="flex items-center gap-1 ml-2">
            <button
              className="text-green-600 hover:text-green-800"
              onClick={handleSave}
            >
              <Check size={18} />
            </button>
            <button
              className="text-red-500 hover:text-red-700"
              onClick={handleCancel}
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
