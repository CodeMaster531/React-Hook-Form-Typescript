import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import {
  useGetColorsQuery,
  useGetUserColorsQuery,
  useSaveUserColorsMutation,
} from "../services/colors/colorsApi";
import { Color, UserColorPayload } from "@demoapp/common";

interface FormValues {
  colors: { value: number; label: string }[];
}

const userId = 1; // dummy value used to save color values into the table

export const ColorForm: React.FC = () => {
  const { data: colorsData, isLoading: colorsLoading, isError: colorsError } = useGetColorsQuery();
  const [loaded, setLoaded] = useState(false);
  const { data: userData, isLoading: userLoading, isError: userError, refetch } = useGetUserColorsQuery(userId, { skip: !loaded });
  const [saveUserColors, { isLoading: saving }] = useSaveUserColorsMutation();

  const { control, handleSubmit, reset } = useForm<FormValues>({ defaultValues: { colors: [] } });

  const [options, setOptions] = useState<{ value: number; label: string }[]>([]);

  useEffect(() => {
    if (colorsData) setOptions(colorsData.map((c: Color) => ({ value: c.id, label: c.name })));
  }, [colorsData]);

  useEffect(() => {
    if (userData && options.length) {
      const selectedIds = userData.selectedColors.split(",").filter(Boolean);
      reset({ colors: options.filter((opt) => selectedIds.includes(opt.value.toString())) });
    }
  }, [userData, options, reset]);

  const onSubmit = async (data: FormValues) => {
    const payload: UserColorPayload = {
      id: userId,
      selectedColors: data.colors.map((c) => c.value).join(","),
    };
    await saveUserColors(payload).unwrap();
    alert("Saved successfully!");
  };

  const onClear = () => {
    // Immediately clear the UI
    reset({ colors: [] });

    // Persist the cleared selection to the DB and then load the saved (empty) state
    (async () => {
      const payload = { id: userId, selectedColors: "" } as UserColorPayload;
      try {
        await saveUserColors(payload).unwrap();
        // Ensure data is loaded from server. If not loaded yet, enable loading first.
        if (!loaded) setLoaded(true);
        // If we already had loading enabled, refetch to get the saved empty data.
        if (refetch) await refetch();
        // After refetch, form will be updated by the userData effect above.
      } catch (err) {
        // In a real app show an error toast; for now just log
        // eslint-disable-next-line no-console
        console.error("Failed to save cleared colors", err);
      }
    })();
  };

  if (colorsLoading || userLoading) return <div>Loading...</div>;
  if (colorsError || userError) return <div>Error loading data.</div>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: 400, margin: "20px auto" }}>
      <Controller
        name="colors"
        control={control}
        render={({ field }) => <Select {...field} options={options} isMulti closeMenuOnSelect={false} />}
      />
      <div style={{ marginTop: 10 }}>
        <button type="button" onClick={() => setLoaded(true)} style={{ marginRight: 8 }}>
          Load
        </button>
        <button type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
        <button type="button" onClick={onClear} style={{ marginLeft: 10 }}>Clear</button>
      </div>
    </form>
  );
};
