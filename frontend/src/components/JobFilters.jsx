
function JobFilters({
  search,
  setSearch,
  location,
  setLocation,
  employmentType,
  setEmploymentType,
  verificationStatus,
  setVerificationStatus,
  locations,
  employmentTypes,
  clearFilters,
}) {
  return (
    <>
      <div className="job-filters">
        <input
          type="search"
          placeholder="Search job title or company..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search job title or company"
        />

        <select
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          aria-label="Filter by location"
        >
          <option value="">All locations</option>
          {locations.map((place) => (
            <option key={place} value={place}>
              {place}
            </option>
          ))}
        </select>

        <select
          value={employmentType}
          onChange={(event) => setEmploymentType(event.target.value)}
          aria-label="Filter by employment type"
        >
          <option value="">All employment types</option>
          {employmentTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>

        <select
          value={verificationStatus}
          onChange={(event) =>
            setVerificationStatus(event.target.value)
          }
          aria-label="Filter by verification status"
        >
          <option value="">All job statuses</option>
          <option value="verified">Verified jobs</option>
          <option value="unverified">Unverified jobs</option>
          <option value="sample">Sample listings</option>
        </select>
      </div>

      <div className="filter-actions">
        <button
          type="button"
          className="clear-filters-button"
          onClick={clearFilters}
        >
          Clear filters
        </button>
      </div>
    </>
  );
}

export default JobFilters;
