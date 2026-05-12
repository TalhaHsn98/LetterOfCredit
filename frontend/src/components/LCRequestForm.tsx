import { useState } from 'react'
import { createLCRequest } from '../services/lcService'
import type { CreateLCRequestDto } from '../services/lcService'

const LCRequestForm = () => {
  const [formData, setFormData] = useState<CreateLCRequestDto>({
    applicantName: '',
    applicantAddress: '',
    applicantContact: '',
    applicantReference: '',
    beneficiaryName: '',
    beneficiaryAddress: '',
    beneficiaryContact: '',
    issuingBank: '',
    advisingBank: '',
    confirmingBank: '',
    reimbursingBank: '',
    lcType: 'Sight',
    availableWith: 'Issuing Bank',
    shipmentTerms: 'FOB',
    placeOfExpiry: '',
    latestShipmentDate: '',
    partialShipmentAllowed: false,
    transshipmentAllowed: false,
    amount: 0,
    currency: 'USD',
    lcNumber: '',
    issueDate: '',
    expiryDate: '',
    goodsDescription: '',
    quantity: 0,
    unit: '',
    unitPrice: 0,
    countryOfOrigin: '',
    portOfLoading: '',
    portOfDischarge: '',
    shipmentDate: '',
    commercialInvoice: false,
    billOfLading: false,
    certificateOfOrigin: false,
    insuranceCertificate: false,
    packingList: false,
    inspectionCertificate: false,
    qualityCertificate: false,
    presentationDeadline: '',
    paymentTerms: '',
    paymentInstructions: '',
    insuranceCoverageDetails: '',
    additionalTerms: '',
    status: 'Submitted'
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'number' ? parseFloat(value) || 0 : value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      await createLCRequest(formData)
      setSuccess(true)
      // Reset form
      setFormData({
        applicantName: '',
        applicantAddress: '',
        applicantContact: '',
        applicantReference: '',
        beneficiaryName: '',
        beneficiaryAddress: '',
        beneficiaryContact: '',
        issuingBank: '',
        advisingBank: '',
        confirmingBank: '',
        reimbursingBank: '',
        lcType: 'Sight',
        availableWith: 'Issuing Bank',
        shipmentTerms: 'FOB',
        placeOfExpiry: '',
        latestShipmentDate: '',
        partialShipmentAllowed: false,
        transshipmentAllowed: false,
        amount: 0,
        currency: 'USD',
        lcNumber: '',
        issueDate: '',
        expiryDate: '',
        goodsDescription: '',
        quantity: 0,
        unit: '',
        unitPrice: 0,
        countryOfOrigin: '',
        portOfLoading: '',
        portOfDischarge: '',
        shipmentDate: '',
        commercialInvoice: false,
        billOfLading: false,
        certificateOfOrigin: false,
        insuranceCertificate: false,
        packingList: false,
        inspectionCertificate: false,
        qualityCertificate: false,
        presentationDeadline: '',
        paymentTerms: '',
        paymentInstructions: '',
        insuranceCoverageDetails: '',
        additionalTerms: '',
        status: 'Submitted'
      })
    } catch (err) {
      setError('Failed to create LC request. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Letter of Credit Application</h1>
        <p className="mt-2 text-slate-600">Submit a new LC request for trade finance processing.</p>
      </div>

      {success && (
        <div className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-emerald-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-emerald-800">LC Request Submitted Successfully</p>
              <p className="mt-1 text-sm text-emerald-700">Your application has been received and is under review.</p>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6 rounded-2xl bg-rose-50 border border-rose-200 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-rose-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-rose-800">{error}</p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Applicant Details */}
        <div className="rounded-3xl bg-white p-6 shadow-card">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Applicant Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="applicantName" className="block text-sm font-medium text-slate-700 mb-2">
                Applicant Name *
              </label>
              <input
                type="text"
                id="applicantName"
                name="applicantName"
                value={formData.applicantName}
                onChange={handleInputChange}
                required
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Enter applicant name"
              />
            </div>
            <div>
              <label htmlFor="applicantContact" className="block text-sm font-medium text-slate-700 mb-2">
                Contact Information
              </label>
              <input
                type="text"
                id="applicantContact"
                name="applicantContact"
                value={formData.applicantContact}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Phone or email"
              />
            </div>
            <div>
              <label htmlFor="applicantReference" className="block text-sm font-medium text-slate-700 mb-2">
                Applicant Reference
              </label>
              <input
                type="text"
                id="applicantReference"
                name="applicantReference"
                value={formData.applicantReference}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Internal applicant reference"
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="applicantAddress" className="block text-sm font-medium text-slate-700 mb-2">
                Address
              </label>
              <textarea
                id="applicantAddress"
                name="applicantAddress"
                value={formData.applicantAddress}
                onChange={handleInputChange}
                rows={3}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Enter full address"
              />
            </div>
          </div>
        </div>

        {/* Beneficiary Details */}
        <div className="rounded-3xl bg-white p-6 shadow-card">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Beneficiary Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="beneficiaryName" className="block text-sm font-medium text-slate-700 mb-2">
                Beneficiary Name *
              </label>
              <input
                type="text"
                id="beneficiaryName"
                name="beneficiaryName"
                value={formData.beneficiaryName}
                onChange={handleInputChange}
                required
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Enter beneficiary name"
              />
            </div>
            <div>
              <label htmlFor="beneficiaryContact" className="block text-sm font-medium text-slate-700 mb-2">
                Contact Information
              </label>
              <input
                type="text"
                id="beneficiaryContact"
                name="beneficiaryContact"
                value={formData.beneficiaryContact}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Phone or email"
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="beneficiaryAddress" className="block text-sm font-medium text-slate-700 mb-2">
                Address
              </label>
              <textarea
                id="beneficiaryAddress"
                name="beneficiaryAddress"
                value={formData.beneficiaryAddress}
                onChange={handleInputChange}
                rows={3}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Enter full address"
              />
            </div>
          </div>
        </div>

        {/* Banking & Trade Terms */}
        <div className="rounded-3xl bg-white p-6 shadow-card">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Banking & Trade Terms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="issuingBank" className="block text-sm font-medium text-slate-700 mb-2">
                Issuing Bank
              </label>
              <input
                type="text"
                id="issuingBank"
                name="issuingBank"
                value={formData.issuingBank}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Bank name"
              />
            </div>
            <div>
              <label htmlFor="advisingBank" className="block text-sm font-medium text-slate-700 mb-2">
                Advising Bank
              </label>
              <input
                type="text"
                id="advisingBank"
                name="advisingBank"
                value={formData.advisingBank}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Bank name"
              />
            </div>
            <div>
              <label htmlFor="confirmingBank" className="block text-sm font-medium text-slate-700 mb-2">
                Confirming Bank
              </label>
              <input
                type="text"
                id="confirmingBank"
                name="confirmingBank"
                value={formData.confirmingBank}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Bank name"
              />
            </div>
            <div>
              <label htmlFor="reimbursingBank" className="block text-sm font-medium text-slate-700 mb-2">
                Reimbursing Bank
              </label>
              <input
                type="text"
                id="reimbursingBank"
                name="reimbursingBank"
                value={formData.reimbursingBank}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Bank name"
              />
            </div>
            <div>
              <label htmlFor="lcType" className="block text-sm font-medium text-slate-700 mb-2">
                LC Type
              </label>
              <select
                id="lcType"
                name="lcType"
                value={formData.lcType}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              >
                <option value="Sight">Sight</option>
                <option value="Usance">Usance</option>
                <option value="Deferred">Deferred</option>
              </select>
            </div>
            <div>
              <label htmlFor="availableWith" className="block text-sm font-medium text-slate-700 mb-2">
                Available With
              </label>
              <select
                id="availableWith"
                name="availableWith"
                value={formData.availableWith}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              >
                <option value="Issuing Bank">Issuing Bank</option>
                <option value="Advising Bank">Advising Bank</option>
                <option value="Any Bank">Any Bank</option>
              </select>
            </div>
            <div>
              <label htmlFor="shipmentTerms" className="block text-sm font-medium text-slate-700 mb-2">
                Shipment Terms
              </label>
              <input
                type="text"
                id="shipmentTerms"
                name="shipmentTerms"
                value={formData.shipmentTerms}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="FOB, CIF, DDP"
              />
            </div>
            <div>
              <label htmlFor="placeOfExpiry" className="block text-sm font-medium text-slate-700 mb-2">
                Place of Expiry
              </label>
              <input
                type="text"
                id="placeOfExpiry"
                name="placeOfExpiry"
                value={formData.placeOfExpiry}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="City or port"
              />
            </div>
            <div>
              <label htmlFor="latestShipmentDate" className="block text-sm font-medium text-slate-700 mb-2">
                Latest Shipment Date
              </label>
              <input
                type="date"
                id="latestShipmentDate"
                name="latestShipmentDate"
                value={formData.latestShipmentDate}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              />
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  name="partialShipmentAllowed"
                  checked={formData.partialShipmentAllowed}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-slate-300 rounded"
                />
                Allow Partial Shipments
              </label>
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  name="transshipmentAllowed"
                  checked={formData.transshipmentAllowed}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-slate-300 rounded"
                />
                Allow Transshipment
              </label>
            </div>
          </div>
        </div>

        {/* LC Details */}
        <div className="rounded-3xl bg-white p-6 shadow-card">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">LC Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-slate-700 mb-2">
                Amount *
              </label>
              <input
                type="number"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                required
                min="0"
                step="0.01"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="0.00"
              />
            </div>
            <div>
              <label htmlFor="currency" className="block text-sm font-medium text-slate-700 mb-2">
                Currency *
              </label>
              <select
                id="currency"
                name="currency"
                value={formData.currency}
                onChange={handleInputChange}
                required
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="JPY">JPY</option>
                <option value="CAD">CAD</option>
                <option value="AUD">AUD</option>
              </select>
            </div>
            <div>
              <label htmlFor="lcNumber" className="block text-sm font-medium text-slate-700 mb-2">
                LC Number
              </label>
              <input
                type="text"
                id="lcNumber"
                name="lcNumber"
                value={formData.lcNumber}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="LC reference number"
              />
            </div>
            <div>
              <label htmlFor="issueDate" className="block text-sm font-medium text-slate-700 mb-2">
                Issue Date
              </label>
              <input
                type="date"
                id="issueDate"
                name="issueDate"
                value={formData.issueDate}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              />
            </div>
            <div>
              <label htmlFor="expiryDate" className="block text-sm font-medium text-slate-700 mb-2">
                Expiry Date
              </label>
              <input
                type="date"
                id="expiryDate"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              />
            </div>
          </div>
        </div>

        {/* Goods Details */}
        <div className="rounded-3xl bg-white p-6 shadow-card">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Goods Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="goodsDescription" className="block text-sm font-medium text-slate-700 mb-2">
                Goods Description
              </label>
              <textarea
                id="goodsDescription"
                name="goodsDescription"
                value={formData.goodsDescription}
                onChange={handleInputChange}
                rows={3}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Describe the goods being traded"
              />
            </div>
            <div>
              <label htmlFor="countryOfOrigin" className="block text-sm font-medium text-slate-700 mb-2">
                Country of Origin
              </label>
              <input
                type="text"
                id="countryOfOrigin"
                name="countryOfOrigin"
                value={formData.countryOfOrigin}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Country where goods originate"
              />
            </div>
            <div>
              <label htmlFor="quantity" className="block text-sm font-medium text-slate-700 mb-2">
                Quantity
              </label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="0.00"
              />
            </div>
            <div>
              <label htmlFor="unit" className="block text-sm font-medium text-slate-700 mb-2">
                Unit
              </label>
              <input
                type="text"
                id="unit"
                name="unit"
                value={formData.unit}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="e.g., kg, tons, pieces"
              />
            </div>
            <div>
              <label htmlFor="unitPrice" className="block text-sm font-medium text-slate-700 mb-2">
                Unit Price
              </label>
              <input
                type="number"
                id="unitPrice"
                name="unitPrice"
                value={formData.unitPrice}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Shipment Details */}
        <div className="rounded-3xl bg-white p-6 shadow-card">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Shipment Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="portOfLoading" className="block text-sm font-medium text-slate-700 mb-2">
                Port of Loading
              </label>
              <input
                type="text"
                id="portOfLoading"
                name="portOfLoading"
                value={formData.portOfLoading}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Port of origin"
              />
            </div>
            <div>
              <label htmlFor="portOfDischarge" className="block text-sm font-medium text-slate-700 mb-2">
                Port of Discharge
              </label>
              <input
                type="text"
                id="portOfDischarge"
                name="portOfDischarge"
                value={formData.portOfDischarge}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Destination port"
              />
            </div>
            <div>
              <label htmlFor="shipmentDate" className="block text-sm font-medium text-slate-700 mb-2">
                Shipment Date
              </label>
              <input
                type="date"
                id="shipmentDate"
                name="shipmentDate"
                value={formData.shipmentDate}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              />
            </div>
          </div>
        </div>

        {/* Documents Required */}
        <div className="rounded-3xl bg-white p-6 shadow-card">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Documents Required</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="commercialInvoice"
                checked={formData.commercialInvoice}
                onChange={handleInputChange}
                className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-slate-300 rounded"
              />
              <span className="ml-2 text-sm text-slate-700">Commercial Invoice</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="billOfLading"
                checked={formData.billOfLading}
                onChange={handleInputChange}
                className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-slate-300 rounded"
              />
              <span className="ml-2 text-sm text-slate-700">Bill of Lading</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="certificateOfOrigin"
                checked={formData.certificateOfOrigin}
                onChange={handleInputChange}
                className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-slate-300 rounded"
              />
              <span className="ml-2 text-sm text-slate-700">Certificate of Origin</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="insuranceCertificate"
                checked={formData.insuranceCertificate}
                onChange={handleInputChange}
                className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-slate-300 rounded"
              />
              <span className="ml-2 text-sm text-slate-700">Insurance Certificate</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="packingList"
                checked={formData.packingList}
                onChange={handleInputChange}
                className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-slate-300 rounded"
              />
              <span className="ml-2 text-sm text-slate-700">Packing List</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="inspectionCertificate"
                checked={formData.inspectionCertificate}
                onChange={handleInputChange}
                className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-slate-300 rounded"
              />
              <span className="ml-2 text-sm text-slate-700">Inspection Certificate</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="qualityCertificate"
                checked={formData.qualityCertificate}
                onChange={handleInputChange}
                className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-slate-300 rounded"
              />
              <span className="ml-2 text-sm text-slate-700">Quality Certificate</span>
            </label>
            <div className="md:col-span-2">
              <label htmlFor="presentationDeadline" className="block text-sm font-medium text-slate-700 mb-2">
                Document Presentation Deadline
              </label>
              <input
                type="text"
                id="presentationDeadline"
                name="presentationDeadline"
                value={formData.presentationDeadline}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="e.g. within 21 days of shipment"
              />
            </div>
          </div>
        </div>

        {/* Additional Terms */}
        <div className="rounded-3xl bg-white p-6 shadow-card">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Additional Terms</h2>
          <div className="space-y-6">
            <div>
              <label htmlFor="paymentTerms" className="block text-sm font-medium text-slate-700 mb-2">
                Payment Terms
              </label>
              <textarea
                id="paymentTerms"
                name="paymentTerms"
                value={formData.paymentTerms}
                onChange={handleInputChange}
                rows={3}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Specify payment terms and conditions"
              />
            </div>
            <div>
              <label htmlFor="paymentInstructions" className="block text-sm font-medium text-slate-700 mb-2">
                Payment Instructions
              </label>
              <textarea
                id="paymentInstructions"
                name="paymentInstructions"
                value={formData.paymentInstructions}
                onChange={handleInputChange}
                rows={3}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Instructions for payment / reimbursement"
              />
            </div>
            <div>
              <label htmlFor="insuranceCoverageDetails" className="block text-sm font-medium text-slate-700 mb-2">
                Insurance Coverage Details
              </label>
              <textarea
                id="insuranceCoverageDetails"
                name="insuranceCoverageDetails"
                value={formData.insuranceCoverageDetails}
                onChange={handleInputChange}
                rows={3}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Describe any required insurance coverage"
              />
            </div>
            <div>
              <label htmlFor="additionalTerms" className="block text-sm font-medium text-slate-700 mb-2">
                Additional Terms and Conditions
              </label>
              <textarea
                id="additionalTerms"
                name="additionalTerms"
                value={formData.additionalTerms}
                onChange={handleInputChange}
                rows={4}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Any additional terms or special conditions"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-slate-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Submitting...' : 'Submit LC Request'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default LCRequestForm