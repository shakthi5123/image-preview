{/* manual + firebase image upload with preview */}
<div className="flex flex-col gap-2 md:col-span-2">
  <label className="text-xs opacity-70">Food Image</label>

  {/* PREVIEW */}
  {item.image ? (
    <div className="w-28 h-20 rounded overflow-hidden border">
      <img src={item.image} className="w-full h-full object-cover" />
    </div>
  ) : (
    <div className="w-28 h-20 flex items-center justify-center text-xs bg-gray-200 dark:bg-white/10 rounded border">
      No image
    </div>
  )}

  {/* INPUT + UPLOAD + REMOVE */}
  <div className="flex items-center gap-3">

    {/* MANUAL URL INPUT */}
    <input
      placeholder="Image URL"
      value={item.image || ""}
      onChange={(e) => updateItem(index, "image", e.target.value)}
      className="flex-1 px-3 py-2 rounded border bg-black/10 dark:bg-white/10 focus:outline-none"
    />

    {/* UPLOAD BUTTON */}
    <label className="px-3 py-2 rounded border bg-black/5 dark:bg-white/5 cursor-pointer hover:bg-black/10 dark:hover:bg-white/10 transition">
      Replace
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          const url = await uploadImageToFirebase(file, "foodMenu");
          updateItem(index, "image", url);
        }}
      />
    </label>

    {/* REMOVE BUTTON */}
    {item.image && (
      <button
        onClick={() => updateItem(index, "image", "")}
        className="px-3 py-2 rounded border bg-red-500 text-white hover:bg-red-600 transition"
      >
        Remove
      </button>
    )}
  </div>
</div>