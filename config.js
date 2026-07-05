// config.js - সব ফাইলের জন্য মাস্টার ডাটাবেস কন্ট্রোল
const DB_NAME = "ShopDB";
const DB_VERSION = 35; // ভার্সন ৩৫ করা হলো (পাইকারি রেট টেবিল যুক্ত করার জন্য)

function openDB(callback) {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (e) => {
        const db = e.target.result;
        console.log("ডাটাবেস আপডেট হচ্ছে...");

        // ১. সাধারণ দোকানদার/কাস্টমার টেবিল
        if (!db.objectStoreNames.contains("shops")) {
            db.createObjectStore("shops", { keyPath: "id" });
        }
        // ২. সাধারণ প্রোডাক্ট টেবিল
        if (!db.objectStoreNames.contains("products")) {
            db.createObjectStore("products", { keyPath: "id" });
        }
        // ৩. অর্ডার রেকর্ড টেবিল
        if (!db.objectStoreNames.contains("orders")) {
            db.createObjectStore("orders", { keyPath: "id" });
        }
        // ৪. সাপ্লায়ার টেবিল (কন্টাক্ট লিস্ট)
        if (!db.objectStoreNames.contains("suppliers")) {
            db.createObjectStore("suppliers", { keyPath: "id" });
        }
        // ৫. দৈনিক খরচ টেবিল
        if (!db.objectStoreNames.contains("expenses")) {
            db.createObjectStore("expenses", { keyPath: "id" });
        }
        // ৬. নোটবুক টেবিল
        if (!db.objectStoreNames.contains("notes")) {
            db.createObjectStore("notes", { keyPath: "id" });
        }
        // ৭. পেমেন্ট/জমা টেবিল
        if (!db.objectStoreNames.contains("payments")) {
            db.createObjectStore("payments", { keyPath: "id" });
        }
        // ৮. পার্টনারশিপ কাস্টমার টেবিল
        if (!db.objectStoreNames.contains("p_customers")) {
            db.createObjectStore("p_customers", { keyPath: "id" });
        }
        // ৯. পার্টনারশিপ প্রোডাক্ট টেবিল
        if (!db.objectStoreNames.contains("p_products")) {
            db.createObjectStore("p_products", { keyPath: "id" });
        }
        // ১০. পার্টনারশিপ ইনভেন্টরি/স্টক টেবিল
        if (!db.objectStoreNames.contains("p_inventory")) {
            db.createObjectStore("p_inventory", { keyPath: "id" });
        }
        // ১১. আইনি ভল্ট টেবিল (পার্টনার চুক্তিপত্র)
        if (!db.objectStoreNames.contains("p_vault")) {
            db.createObjectStore("p_vault", { keyPath: "id" });
        }
        // ১২. সাপ্লায়ার আইনি ভল্ট (চুক্তিপত্র)
        if (!db.objectStoreNames.contains("supplier_legal")) {
            db.createObjectStore("supplier_legal", { keyPath: "id" });
        }
        // ১৩. মার্কেট রিসার্চ টেবিল (আপনার আগের ডাটা)
        if (!db.objectStoreNames.contains("market_research")) {
            db.createObjectStore("market_research", { keyPath: "id" });
        }
        // ১৪. পাইকারি রেট সংগ্রহের নতুন টেবিল (prv.html এর জন্য)
        if (!db.objectStoreNames.contains("wholesale_rates")) {
            db.createObjectStore("wholesale_rates", { keyPath: "id" });
        }
    };

    request.onsuccess = (e) => {
        callback(e.target.result);
    };

    request.onerror = (e) => {
        console.error("ডাটাবেস এরর:", e.target.error);
        alert("ডাটাবেস কানেক্ট করতে সমস্যা হচ্ছে!");
    };
}