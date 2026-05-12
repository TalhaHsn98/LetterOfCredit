import { apiClient } from './api'

export interface LCRequestDto {
  id: string
  // Applicant Details
  applicantName: string
  applicantAddress: string
  applicantContact: string
  applicantReference: string
  // Beneficiary Details
  beneficiaryName: string
  beneficiaryAddress: string
  beneficiaryContact: string
  // Banking Details
  issuingBank: string
  advisingBank: string
  confirmingBank: string
  reimbursingBank: string
  lcType: string
  availableWith: string
  shipmentTerms: string
  placeOfExpiry: string
  latestShipmentDate?: string
  partialShipmentAllowed: boolean
  transshipmentAllowed: boolean
  // LC Details
  amount: number
  currency: string
  lcNumber: string
  issueDate?: string
  expiryDate?: string
  // Goods Details
  goodsDescription: string
  quantity?: number
  unit: string
  unitPrice?: number
  countryOfOrigin: string
  // Shipment Details
  portOfLoading: string
  portOfDischarge: string
  shipmentDate?: string
  // Documents Required
  commercialInvoice: boolean
  billOfLading: boolean
  certificateOfOrigin: boolean
  insuranceCertificate: boolean
  packingList: boolean
  inspectionCertificate: boolean
  qualityCertificate: boolean
  presentationDeadline: string
  // Additional Terms
  paymentTerms: string
  paymentInstructions: string
  insuranceCoverageDetails: string
  additionalTerms: string
  // Status and Dates
  status: string
  createdDate: string
}

export interface CreateLCRequestDto {
  // Applicant Details
  applicantName: string
  applicantAddress?: string
  applicantContact?: string
  applicantReference?: string
  // Beneficiary Details
  beneficiaryName: string
  beneficiaryAddress?: string
  beneficiaryContact?: string
  // Banking Details
  issuingBank?: string
  advisingBank?: string
  confirmingBank?: string
  reimbursingBank?: string
  lcType?: string
  availableWith?: string
  shipmentTerms?: string
  placeOfExpiry?: string
  latestShipmentDate?: string
  partialShipmentAllowed?: boolean
  transshipmentAllowed?: boolean
  // LC Details
  amount: number
  currency: string
  lcNumber?: string
  issueDate?: string
  expiryDate?: string
  // Goods Details
  goodsDescription?: string
  quantity?: number
  unit?: string
  unitPrice?: number
  countryOfOrigin?: string
  // Shipment Details
  portOfLoading?: string
  portOfDischarge?: string
  shipmentDate?: string
  // Documents Required
  commercialInvoice: boolean
  billOfLading: boolean
  certificateOfOrigin: boolean
  insuranceCertificate: boolean
  packingList: boolean
  inspectionCertificate?: boolean
  qualityCertificate?: boolean
  presentationDeadline?: string
  // Additional Terms
  paymentTerms?: string
  paymentInstructions?: string
  insuranceCoverageDetails?: string
  additionalTerms?: string
  // Status
  status?: string
}

export const getLCRequests = async (): Promise<LCRequestDto[]> => {
  const response = await apiClient.get<LCRequestDto[]>('/lc')
  return response.data
}

export const getLCRequestById = async (id: string): Promise<LCRequestDto> => {
  const response = await apiClient.get<LCRequestDto>(`/lc/${id}`)
  return response.data
}

export const createLCRequest = async (payload: CreateLCRequestDto): Promise<LCRequestDto> => {
  const response = await apiClient.post<LCRequestDto>('/lc', payload)
  return response.data
}

export const updateLCStatus = async (id: string, status: string): Promise<LCRequestDto> => {
  const response = await apiClient.patch<LCRequestDto>(`/lc/${id}/status`, { status })
  return response.data
}
