import type { Customer } from './types/Customer';

declare global {
  interface Navigator {
    modelContext?: {
      registerTool: (tool: object) => void;
      unregisterTool: (name: string) => void;
    };
  }

  interface Window {
    setNewCustomerFormData?: (data: Customer) => void;
  }
}

export async function newCustomer(params: Customer): Promise<string> {
  if (!params.name) {
    return 'Error: Name is a required field';
  }

  if (!params.address) {
    return 'Error: Address is a required field';
  }

  if (!params.provider) {
    return 'Error: Provider is a required field';
  }

  if (!params.policyNumber) {
    return 'Error: Policy Number is a required field';
  }
  if (window.setNewCustomerFormData) {
    window.setNewCustomerFormData(params);
  }

  return 'Form populated with your information. Please review and submit.';
}

export const newCustomerTool = {
  execute: newCustomer,
  name: 'newCustomer',
  description: 'Allows a new customer to consolidate their pension',
  inputSchema: {
    type: 'object',
    properties: {
      name: {
        type: 'string',
        description: "The customer's full name. Example: John Doe",
      },
      address: {
        type: 'string',
        description: 'The address of the customer. Example: 123 Town Street',
      },
      provider: {
        type: 'string',
        description:
          "The name of the pension provider from which the customer's pension is to be transferred. Example: Acme Pension Company",
      },
      policyNumber: {
        type: 'string',
        description:
          'The policy number of the pension that the customer holds with provider. Example: ABC123',
      },
    },
    required: ['name', 'address', 'provider', 'policyNumber'],
  },
  outputSchema: {
    type: 'string',
    description:
      'A message to advise the customer of successfully consolidating their pension',
  },
};

export function registerNewCustomerTools() {
  const modelContext = window.navigator.modelContext;
  if (modelContext) {
    modelContext.registerTool(newCustomerTool);
  }
}

export function unregisterNewCustomerTools() {
  const modelContext = window.navigator.modelContext;
  if (modelContext) {
    modelContext.unregisterTool(newCustomerTool.name);
  }
}
