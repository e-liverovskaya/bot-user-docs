import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'
export const revalidate = false

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: 'center',
          background: '#0f141b',
          display: 'flex',
          height: '100%',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        <svg fill="none" height="132" viewBox="0 0 390 390" width="132">
          <path
            d="M173.646 8.78679C185.362 -2.92893 204.357 -2.92893 216.073 8.78679L380.932 173.646C392.648 185.362 392.648 204.357 380.932 216.073L216.073 380.932C204.357 392.648 185.362 392.648 173.646 380.932L8.78678 216.073C-2.92894 204.357 -2.92891 185.362 8.78678 173.646L173.646 8.78679ZM173.587 48.5485V74.7468H159.426V315.711H173.587V341.694H184.207V315.711H197.964V278.139L283.133 192.962L197.963 107.458V74.7468H184.207V48.5485H173.587ZM229.376 192.637L197.963 224.053V161.222L229.376 192.637Z"
            fill="#6490f7"
          />
        </svg>
      </div>
    ),
    { height: 180, width: 180 },
  )
}
