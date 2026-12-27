export type DocumentType = 'passport' | 'visa' | 'idPhoto'

export interface RequirementRange {
  min: number
  max: number
}

export interface DocumentPhotoRequirement {
  /** Jurisdiction code and document type, for example "US:passport". */
  id: string
  country: { code: string; name: string }
  documentType: DocumentType
  dimensions: {
    widthMm: number
    heightMm: number
    /** Conversion from millimetres rounded to two decimals, not a separately sourced value. */
    widthInchesApprox: number | null
    heightInchesApprox: number | null
  }
  /** A null field means the value was not normalized, not that the authority has no rule. */
  digitalConstraints: {
    format: 'jpeg' | 'png' | null
    widthPx: number | null
    heightPx: number | null
    minWidthPx: number | null
    minHeightPx: number | null
    maxFileSizeBytes: number | null
    notes: string[]
  } | null
  background: {
    requirement: string
    /** An editor rendering value, not an authority-specified colour unless the linked source states it. */
    hex: string | null
    preparationMode: string | null
  }
  headRule: {
    summary: string
    heightPercent: RequirementRange | null
    heightMm: RequirementRange | null
    widthMm: RequirementRange | null
  }
  /** true only for documented eligibility, false for a documented restriction, null when not evaluated. */
  selfServiceEligible: boolean | null
  officialSourceName: string
  officialSourceUrl: string
  /** Date the official source was last reviewed for this record (YYYY-MM-DD). */
  lastReviewed: string
  canonicalGuideUrl: string
}

export interface Dataset {
  schemaVersion: string
  datasetVersion: string
  releaseDate: string
  lastUpdated: string
  recordCount: number
  methodology: Record<string, string>
  records: DocumentPhotoRequirement[]
}

/** The whole dataset: release metadata, methodology notes and records. */
export declare const dataset: Dataset
/** Every record, sorted by id. */
export declare const records: DocumentPhotoRequirement[]
/** Content version of the data in this package. */
export declare const version: string

/** One record by its id, for example "US:passport". */
export declare function getRequirementById(id: string): DocumentPhotoRequirement | undefined
/** One record by ISO country code (or "EU" for the Schengen area) and document type. */
export declare function getRequirement(
  countryCode: string,
  documentType: DocumentType,
): DocumentPhotoRequirement | undefined
/** Every record of one country or region. */
export declare function listByCountry(countryCode: string): DocumentPhotoRequirement[]
/** Every record of one document type. */
export declare function listByDocumentType(documentType: DocumentType): DocumentPhotoRequirement[]

export default dataset
