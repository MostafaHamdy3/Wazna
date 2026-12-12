import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useForm, useFormState, type DefaultValues, type Resolver } from 'react-hook-form';
import type { z } from 'zod';
import { useShallow } from 'zustand/react/shallow';

import type { StepConfig } from '../model/onboarding-steps';
import { useOnboardingStore } from '../model/onboarding.store';

/**
 * Form for one onboarding step (O3–O6): starts from the draft, validates with the step's
 * schema, saves to the draft and moves on. «التالي» stays disabled until valid.
 */
export const useOnboardingStepForm = <Schema extends z.ZodObject>(step: StepConfig<Schema>) => {
  type Input = z.input<Schema>;
  type Output = z.output<Schema>;

  const update = useOnboardingStore((s) => s.update);
  const defaultValues = useOnboardingStore(useShallow(step.defaults));
  const form = useForm<Input, unknown, Output>({
    // Generic schema: the resolver's own overloads can't infer Input/Output here.
    resolver: zodResolver(step.schema) as unknown as Resolver<Input, unknown, Output>,
    mode: 'onChange',
    defaultValues: defaultValues as DefaultValues<Input>,
  });

  // Subscribe with useFormState, not `form.formState.isValid`: `form` is a stable object, so the
  // React Compiler memoizes reads through its formState proxy and the value would stay stale.
  const { isValid } = useFormState({ control: form.control });

  const submit = form.handleSubmit((values) => {
    update(values);
    router.push(step.next);
  });

  return { form, submit, canSubmit: isValid, stepIndex: step.index };
};
