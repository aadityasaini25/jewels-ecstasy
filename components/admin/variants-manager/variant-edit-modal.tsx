"use client";

import { createContext, useContext, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CurrencyInput } from "@/components/ui/currency-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { CalendarClock, Loader2, RefreshCw, Upload } from "lucide-react";
import { uploadFile } from "@/lib/media-upload/direct-upload";
import { cn } from "@/lib/utils";
import { generateBarcode } from "@/lib/products/codes";
import { useCurrency } from "@/providers/currency-provider";
import {
  collectVariantBarcodes,
  generateVariantSku,
  type MediaItem,
  type ProductVariant,
} from "@/components/admin/variants-manager/helpers";
import { AppImage } from "@/components/ui/app-image";

/** A file uploaded from the variant image picker, added to product media. */
export interface VariantUploadedMedia {
  _id: string;
  url: string;
  filename?: string;
  type?: string;
  mimeType?: string;
  size?: number;
  width?: number;
  height?: number;
}

/**
 * Lets the variant image picker add files to the product's media without
 * threading a callback through every variant row.
 */
export const VariantMediaUploadContext = createContext<
  ((media: VariantUploadedMedia) => void) | null
>(null);

export function ImageSelectorModal({
  open,
  onClose,
  mediaItems,
  selectedIds,
  onSelect,
  isBulk = false,
  bulkCount = 0,
}: {
  open: boolean;
  onClose: () => void;
  mediaItems: MediaItem[];
  /** The images currently assigned, in order. */
  selectedIds: string[];
  /** Called with the chosen images in order (empty = none). */
  onSelect: (ids: string[]) => void;
  isBulk?: boolean;
  bulkCount?: number;
}) {
  const onMediaUploaded = useContext(VariantMediaUploadContext);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [picked, setPicked] = useState<string[]>(selectedIds);
  const [uploading, setUploading] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  // Uploaded here but not yet in the mediaItems prop (it updates a render later).
  const [justUploaded, setJustUploaded] = useState<MediaItem[]>([]);

  // Start from the variant's current images each time the picker opens.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setPicked(selectedIds);
      setUploadError(null);
      setJustUploaded([]);
    }
  }

  const known = new Set(mediaItems.map((m) => m._id));
  const items = [...mediaItems, ...justUploaded.filter((m) => !known.has(m._id))];

  const toggle = (id: string) =>
    setPicked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const handleFiles = async (list: FileList | null) => {
    const files = Array.from(list ?? []).filter((f) =>
      f.type.startsWith("image/"),
    );
    if (files.length === 0 || !onMediaUploaded) return;
    setUploadError(null);
    setUploading((n) => n + files.length);
    await Promise.all(
      files.map(async (file) => {
        try {
          const uploaded = await uploadFile(file);
          const media = {
            _id: uploaded._id,
            url: uploaded.url,
            filename: uploaded.filename,
            type: "image",
            mimeType: uploaded.mimeType,
            size: uploaded.size,
            width: uploaded.width,
            height: uploaded.height,
          };
          onMediaUploaded(media);
          setJustUploaded((prev) => [...prev, { _id: media._id, url: media.url }]);
          setPicked((prev) => [...prev, media._id]);
        } catch (error) {
          setUploadError(
            `${file.name}: ${error instanceof Error ? error.message : "Upload failed"}`,
          );
        } finally {
          setUploading((n) => n - 1);
        }
      }),
    );
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="gap-6 sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {isBulk
              ? `Select images for ${bulkCount} variant${bulkCount !== 1 ? "s" : ""}`
              : "Select variant images"}
          </DialogTitle>
          <DialogDescription>
            Pick one or more images. When a shopper selects this variant, the
            product page shows only these images, in the order you pick them.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {onMediaUploaded ? (
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={uploading > 0}
                onClick={() => fileInputRef.current?.click()}
              >
                {uploading > 0 ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
                {uploading > 0 ? `Uploading ${uploading}…` : "Upload images"}
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(event) => {
                  const files = event.target.files;
                  void handleFiles(files);
                  event.target.value = "";
                }}
              />
              {uploadError ? (
                <p className="text-sm text-destructive">{uploadError}</p>
              ) : null}
            </div>
          ) : null}

          {items.length > 0 ? (
            <div className="grid max-h-[55vh] grid-cols-3 gap-4 overflow-y-auto pr-1 sm:grid-cols-4">
              {items.map((m) => {
                const order = picked.indexOf(m._id);
                const isPicked = order !== -1;
                return (
                  <button
                    key={m._id}
                    type="button"
                    onClick={() => toggle(m._id)}
                    aria-pressed={isPicked}
                    className={cn(
                      "group relative aspect-square overflow-hidden rounded-2xl border bg-muted transition-all hover:shadow-md",
                      isPicked
                        ? "border-primary ring-2 ring-primary/40"
                        : "border-border hover:border-foreground/20",
                    )}
                  >
                    <AppImage
                      src={m.url}
                      alt={m.alt || ""}
                      fill
                      sizes="160px"
                      className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                    {isPicked ? (
                      <span className="absolute left-2 top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
                        {order + 1}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="py-4 text-center text-sm text-muted-foreground">
              No product media yet.{" "}
              {onMediaUploaded
                ? "Upload images above."
                : "Upload images in the Media section first."}
            </p>
          )}
        </div>

        <DialogFooter className="gap-2 sm:justify-between">
          <Button
            type="button"
            variant="ghost"
            disabled={picked.length === 0}
            onClick={() => setPicked([])}
          >
            Clear selection
          </Button>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="button"
              disabled={uploading > 0}
              onClick={() => {
                onSelect(picked);
                onClose();
              }}
            >
              {picked.length > 0
                ? `Use ${picked.length} image${picked.length !== 1 ? "s" : ""}`
                : "Use no images"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Variant Row Component with inline upload

export function VariantEditModal({
  variant,
  variants,
  open,
  onClose,
  onUpdate,
  onRemove,
  defaultRequiresShipping,
  defaultWeightUnit,
  preorderLockedReason = null,
  preordersOff = false,
}: {
  variant: ProductVariant | null;
  variants: ProductVariant[];
  open: boolean;
  onClose: () => void;
  onUpdate: (variant: ProductVariant) => void;
  onRemove: (variantId: string) => void;
  defaultRequiresShipping: boolean;
  defaultWeightUnit: "g" | "kg" | "lb" | "oz";
  preorderLockedReason?: string | null;
  /**
   * The store has switched pre-orders off (Settings → Products). The section
   * then shows only on a variant already selling one, so it can be turned off.
   */
  preordersOff?: boolean;
}) {
  const { currency } = useCurrency();
  const currencySymbol = currency?.symbol || currency?.code || "USD";
  const [createVariant, setCreateVariant] = useState(true);
  const [price, setPrice] = useState(() =>
    variant?.price ? String(variant.price) : "",
  );
  const [comparePrice, setComparePrice] = useState(() =>
    typeof variant?.comparePrice === "number"
      ? String(variant.comparePrice)
      : "",
  );
  const [cost, setCost] = useState(() =>
    typeof variant?.cost === "number" ? String(variant.cost) : "",
  );
  const [sku, setSku] = useState(() => variant?.sku || "");
  const [barcode, setBarcode] = useState(() => variant?.barcode || "");
  const [barcodeFormat, setBarcodeFormat] = useState<
    "auto" | "ean13" | "upca" | "gtin14" | "code128"
  >(() => variant?.barcodeFormat || "auto");
  const [barcodeSource, setBarcodeSource] = useState<
    "unspecified" | "manufacturer" | "gs1" | "internal"
  >(() => variant?.barcodeSource || "unspecified");
  const [requiresShipping, setRequiresShipping] = useState(
    () => variant?.requiresShipping ?? defaultRequiresShipping,
  );
  // "product" keeps the variant following the product's final-sale mark, so
  // changing the product later still reaches it.
  const [finalSaleChoice, setFinalSaleChoice] = useState<"product" | "yes" | "no">(
    () =>
      typeof variant?.finalSale === "boolean"
        ? variant.finalSale
          ? "yes"
          : "no"
        : "product",
  );
  const [weight, setWeight] = useState(() =>
    typeof variant?.weight === "number" ? String(variant.weight) : "",
  );
  const [weightUnit, setWeightUnit] = useState<"g" | "kg" | "lb" | "oz">(
    () => variant?.weightUnit || defaultWeightUnit,
  );
  const [preorderEnabled, setPreorderEnabled] = useState(
    () => variant?.preorder?.enabled || false,
  );
  const [preorderReleaseDate, setPreorderReleaseDate] = useState(
    () => variant?.preorder?.releaseDate || "",
  );
  const [preorderLimit, setPreorderLimit] = useState(() =>
    typeof variant?.preorder?.limit === "number"
      ? String(variant.preorder.limit)
      : "0",
  );
  const [preorderMessage, setPreorderMessage] = useState(
    () => variant?.preorder?.message || "",
  );
  const [preorderPaymentMode, setPreorderPaymentMode] = useState<
    "full" | "deposit" | "pay_later"
  >(() => variant?.preorder?.paymentMode || "full");
  const [preorderDepositType, setPreorderDepositType] = useState<
    "percentage" | "fixed"
  >(() => variant?.preorder?.depositType || "percentage");
  const [preorderDepositValue, setPreorderDepositValue] = useState(() =>
    typeof variant?.preorder?.depositValue === "number"
      ? String(variant.preorder.depositValue)
      : "0",
  );
  const [preorderSupplierEta, setPreorderSupplierEta] = useState(
    () => variant?.preorder?.supplierEta || "",
  );
  const [preorderBatchName, setPreorderBatchName] = useState(
    () => variant?.preorder?.batchName || "",
  );

  const priceNumber = parseFloat(price);
  const comparePriceNumber = parseFloat(comparePrice);
  const costNumber = parseFloat(cost);
  const hasComparePrice =
    !Number.isNaN(comparePriceNumber) &&
    comparePrice.trim() !== "" &&
    comparePriceNumber >= 0;
  const hasCost =
    !Number.isNaN(costNumber) && cost.trim() !== "" && costNumber >= 0;
  const profit =
    !Number.isNaN(priceNumber) && priceNumber > 0 && hasCost
      ? priceNumber - costNumber
      : null;
  const margin =
    profit !== null && priceNumber > 0 ? (profit / priceNumber) * 100 : null;

  const handleAutoGenerateInventory = () => {
    if (!variant) return;
    const usedBarcodes = collectVariantBarcodes(variants, variant.id);
    setSku(generateVariantSku(variant));
    setBarcode(generateBarcode(usedBarcodes));
    setBarcodeFormat("ean13");
    setBarcodeSource("internal");
  };

  const handleDone = () => {
    if (!variant) return;

    if (!createVariant) {
      onRemove(variant.id);
      onClose();
      return;
    }

    const nextPrice = Number.isNaN(priceNumber)
      ? 0
      : Math.max(0, priceNumber);
    const nextComparePrice = hasComparePrice
      ? Math.max(0, comparePriceNumber)
      : undefined;
    const nextCost = hasCost ? Math.max(0, costNumber) : undefined;

    onUpdate({
      ...variant,
      price: nextPrice,
      comparePrice: nextComparePrice,
      cost: nextCost,
      sku: sku.trim(),
      barcode: barcode.trim() || undefined,
      barcodeFormat: barcodeFormat === "auto" ? undefined : barcodeFormat,
      barcodeSource:
        barcodeSource === "unspecified" ? undefined : barcodeSource,
      requiresShipping,
      finalSale:
        finalSaleChoice === "product" ? undefined : finalSaleChoice === "yes",
      weight:
        requiresShipping && weight.trim() !== ""
          ? Math.max(0, parseFloat(weight) || 0)
          : undefined,
      weightUnit: requiresShipping ? weightUnit : undefined,
      preorder: preorderEnabled
        ? {
            enabled: true,
            releaseDate: preorderReleaseDate || undefined,
            message: preorderMessage.trim() || undefined,
            limit: Math.max(0, parseInt(preorderLimit, 10) || 0),
            reservedQuantity: Math.max(
              0,
              Number(variant.preorder?.reservedQuantity || 0),
            ),
            preorderOnly: variant.preorder?.preorderOnly || false,
            autoConvert: variant.preorder?.autoConvert ?? true,
            paymentMode: preorderPaymentMode,
            depositType: preorderDepositType,
            depositValue: Math.max(
              0,
              parseFloat(preorderDepositValue) || 0,
            ),
            supplierEta: preorderSupplierEta || undefined,
            batchName: preorderBatchName.trim() || undefined,
          }
        : {
            ...variant.preorder,
            enabled: false,
          },
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="max-h-[90vh] gap-0 overflow-y-auto p-0 sm:max-w-[620px]">
        <DialogHeader className="border-b px-4 py-4">
          <DialogTitle className="text-base">
            Edit {variant?.name || "variant"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Edit this variant price, compare-at price, cost, SKU, and barcode.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-0">
          <div className="border-b px-4 py-4">
            <Label className="flex items-center gap-2 text-sm font-normal">
              <input
                type="checkbox"
                checked={createVariant}
                onChange={(event) => setCreateVariant(event.target.checked)}
                className="h-4 w-4 rounded border-gray-300 accent-foreground"
              />
              Create this variant
            </Label>
          </div>

          <div className="space-y-5 border-b px-4 py-4">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="variant-price" className="text-sm font-normal">
                  Price
                </Label>
                <CurrencyInput
                  id="variant-price"
                  currencySymbol={currencySymbol}
                  step="0.01"
                  min="0"
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                  className="h-9"
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="variant-compare-price"
                  className="text-sm font-normal"
                >
                  Compare-at price
                </Label>
                <CurrencyInput
                  id="variant-compare-price"
                  currencySymbol={currencySymbol}
                  step="0.01"
                  min="0"
                  value={comparePrice}
                  onChange={(event) => setComparePrice(event.target.value)}
                  className="h-9"
                  placeholder="0.00"
                />
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="text-sm font-normal">Barcode standard</Label>
                <Select value={barcodeFormat} onValueChange={(value) => setBarcodeFormat(value as typeof barcodeFormat)}>
                  <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="auto">Auto-detect</SelectItem>
                    <SelectItem value="ean13">EAN-13 / GTIN-13</SelectItem>
                    <SelectItem value="upca">UPC-A / GTIN-12</SelectItem>
                    <SelectItem value="gtin14">GTIN-14</SelectItem>
                    <SelectItem value="code128">Code 128 (internal)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm font-normal">Identifier source</Label>
                <Select value={barcodeSource} onValueChange={(value) => setBarcodeSource(value as typeof barcodeSource)}>
                  <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Not specified</SelectItem>
                    <SelectItem value="manufacturer">Manufacturer assigned</SelectItem>
                    <SelectItem value="gs1">GS1 issued</SelectItem>
                    <SelectItem value="internal">Internal store code</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <div className="flex h-8 items-center gap-2 rounded-md border px-3 text-sm">
                <span>Cost</span>
                <span className="text-muted-foreground">{currencySymbol}</span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={cost}
                  onChange={(event) => setCost(event.target.value)}
                  placeholder="--"
                  className="w-16 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
              <div className="flex h-8 items-center gap-2 rounded-md border px-3 text-sm">
                <span>Profit</span>
                <span className="text-muted-foreground">
                  {profit === null
                    ? "--"
                    : `${currencySymbol}${profit.toFixed(2)}`}
                </span>
              </div>
              <div className="flex h-8 items-center gap-2 rounded-md border px-3 text-sm">
                <span>Margin</span>
                <span className="text-muted-foreground">
                  {margin === null ? "--" : `${margin.toFixed(1)}%`}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4 border-b px-4 py-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold">Inventory</h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAutoGenerateInventory}
                disabled={!variant}
                className="h-8 gap-2"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Auto-generate
              </Button>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="variant-sku" className="text-sm font-normal">
                  SKU (Stock Keeping Unit)
                </Label>
                <Input
                  id="variant-sku"
                  value={sku}
                  onChange={(event) => setSku(event.target.value)}
                  className="h-9"
                />
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="variant-barcode"
                  className="text-sm font-normal"
                >
                  Barcode (ISBN, UPC, GTIN, etc.)
                </Label>
                <Input
                  id="variant-barcode"
                  value={barcode}
                  onChange={(event) => setBarcode(event.target.value)}
                  className="h-9"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 border-b px-4 py-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold">Shipping</h3>
              <Label className="flex items-center gap-2 text-sm font-normal">
                <input
                  type="checkbox"
                  checked={requiresShipping}
                  onChange={(event) => setRequiresShipping(event.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 accent-foreground"
                />
                Requires shipping
              </Label>
            </div>
            {requiresShipping && (
              <div className="flex items-center justify-between gap-3">
                <Label className="text-sm font-normal">Returns</Label>
                <Select
                  value={finalSaleChoice}
                  onValueChange={(value) =>
                    setFinalSaleChoice(value as "product" | "yes" | "no")
                  }
                >
                  <SelectTrigger className="h-9 w-[200px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="product">Same as product</SelectItem>
                    <SelectItem value="yes">Final sale</SelectItem>
                    <SelectItem value="no">Returnable</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
            {requiresShipping && (
              <div className="grid gap-3 md:grid-cols-[1fr_140px]">
                <div className="space-y-1.5">
                  <Label htmlFor="variant-weight" className="text-sm font-normal">
                    Weight override
                  </Label>
                  <Input
                    id="variant-weight"
                    type="number"
                    min="0"
                    step="0.01"
                    value={weight}
                    onChange={(event) => setWeight(event.target.value)}
                    className="h-9"
                    placeholder="Use product weight"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm font-normal">Unit</Label>
                  <Select
                    value={weightUnit}
                    onValueChange={(value) =>
                      setWeightUnit(value as "g" | "kg" | "lb" | "oz")
                    }
                  >
                    <SelectTrigger className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kg">kg</SelectItem>
                      <SelectItem value="g">g</SelectItem>
                      <SelectItem value="lb">lb</SelectItem>
                      <SelectItem value="oz">oz</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </div>

          {preordersOff && !variant?.preorder?.enabled ? null : (
            <div className="space-y-4 border-b px-4 py-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 text-sm font-semibold">
                  <CalendarClock className="h-4 w-4" />
                  Pre-order
                </h3>
                <Label className="flex items-center gap-2 text-sm font-normal">
                  <input
                    type="checkbox"
                    checked={preorderEnabled}
                    disabled={Boolean(preorderLockedReason) && !preorderEnabled}
                    onChange={(event) => setPreorderEnabled(event.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 accent-foreground"
                  />
                  Enable
                </Label>
              </div>

              {preorderLockedReason ? (
                <p className="text-muted-foreground text-xs">
                  {preorderLockedReason}
                </p>
              ) : null}

              {preorderEnabled && (
                <div className="space-y-3">
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="variant-preorder-release" className="text-sm font-normal">
                        Expected ship date
                      </Label>
                      <Input
                        id="variant-preorder-release"
                        type="date"
                        value={preorderReleaseDate}
                        onChange={(event) =>
                          setPreorderReleaseDate(event.target.value)
                        }
                        className="h-9"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="variant-preorder-limit" className="text-sm font-normal">
                        Pre-order limit
                      </Label>
                      <Input
                        id="variant-preorder-limit"
                        type="number"
                        min="0"
                        value={preorderLimit}
                        onChange={(event) => setPreorderLimit(event.target.value)}
                        className="h-9"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 md:grid-cols-3">
                    <div className="space-y-1.5">
                      <Label className="text-sm font-normal">Payment</Label>
                      <Select
                        value={preorderPaymentMode}
                        onValueChange={(value) =>
                          setPreorderPaymentMode(
                            value as "full" | "deposit" | "pay_later",
                          )
                        }
                      >
                        <SelectTrigger className="h-9">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="full">Full payment</SelectItem>
                          <SelectItem value="deposit">Deposit</SelectItem>
                          <SelectItem value="pay_later">Pay later</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm font-normal">Deposit type</Label>
                      <Select
                        value={preorderDepositType}
                        onValueChange={(value) =>
                          setPreorderDepositType(value as "percentage" | "fixed")
                        }
                        disabled={preorderPaymentMode !== "deposit"}
                      >
                        <SelectTrigger className="h-9">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="percentage">Percentage</SelectItem>
                          <SelectItem value="fixed">Fixed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="variant-preorder-deposit" className="text-sm font-normal">
                        Deposit value
                      </Label>
                      <Input
                        id="variant-preorder-deposit"
                        type="number"
                        min="0"
                        step="0.01"
                        value={preorderDepositValue}
                        disabled={preorderPaymentMode !== "deposit"}
                        onChange={(event) =>
                          setPreorderDepositValue(event.target.value)
                        }
                        className="h-9"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="variant-supplier-eta" className="text-sm font-normal">
                        Supplier ETA
                      </Label>
                      <Input
                        id="variant-supplier-eta"
                        type="date"
                        value={preorderSupplierEta}
                        onChange={(event) =>
                          setPreorderSupplierEta(event.target.value)
                        }
                        className="h-9"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="variant-batch-name" className="text-sm font-normal">
                        Batch
                      </Label>
                      <Input
                        id="variant-batch-name"
                        value={preorderBatchName}
                        onChange={(event) => setPreorderBatchName(event.target.value)}
                        className="h-9"
                        placeholder="Spring drop"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="variant-preorder-message" className="text-sm font-normal">
                      Storefront message
                    </Label>
                    <Input
                      id="variant-preorder-message"
                      value={preorderMessage}
                      onChange={(event) => setPreorderMessage(event.target.value)}
                      className="h-9"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="border-b px-4 py-4 text-sm text-muted-foreground">
            Save the product to edit more variant details.
          </div>
        </div>

        <DialogFooter className="bg-muted/30 px-4 py-3">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="button" size="sm" onClick={handleDone}>
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Variant Group Component
