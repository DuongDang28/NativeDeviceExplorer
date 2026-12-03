
package com.nativedeviceexplorer

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Path
import android.graphics.RectF
import android.graphics.Typeface
import android.view.View
import kotlin.math.max
import kotlin.math.min

class NativeBatteryView(context: Context) : View(context) {

    var batteryLevel: Float = 0f
        set(value) {
            field = value.coerceIn(0f, 1f)
            invalidate()
        }

    var isCharging: Boolean = false
        set(value) {
            field = value
            invalidate()
        }

    private val density = resources.displayMetrics.density

    private val paint = Paint(Paint.ANTI_ALIAS_FLAG)

    private fun dp(value: Float): Float = value * density

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)

        if (width <= 0 || height <= 0) return

        val centerY = height / 2f

        val batteryLeft = dp(16f)
        val batteryWidth = min(dp(75f), width * 0.35f)
        val batteryHeight = min(dp(30f), height * 0.65f)

        val batteryTop = centerY - batteryHeight / 2f
        val tipWidth = dp(6f)

        drawBatteryBody(
            canvas,
            batteryLeft,
            batteryTop,
            batteryWidth,
            batteryHeight,
            tipWidth
        )

        drawBatteryLevel(
            canvas,
            batteryLeft,
            batteryTop,
            batteryWidth,
            batteryHeight
        )

        val textX = batteryLeft + batteryWidth + dp(20f)

        drawPercentage(
            canvas,
            textX,
            centerY
        )

        if (isCharging) {
            drawChargingIcon(
                canvas,
                textX + dp(48f),
                centerY
            )
        }
    }

    private fun drawBatteryBody(
        canvas: Canvas,
        left: Float,
        top: Float,
        batteryWidth: Float,
        batteryHeight: Float,
        tipWidth: Float
    ) {
        paint.color = Color.DKGRAY
        paint.style = Paint.Style.STROKE
        paint.strokeWidth = dp(2f)

        canvas.drawRoundRect(
            RectF(
                left,
                top,
                left + batteryWidth,
                top + batteryHeight
            ),
            dp(5f),
            dp(5f),
            paint
        )

        paint.style = Paint.Style.FILL

        val centerY = top + batteryHeight / 2f

        canvas.drawRoundRect(
            RectF(
                left + batteryWidth,
                centerY - dp(6f),
                left + batteryWidth + tipWidth,
                centerY + dp(6f)
            ),
            dp(2f),
            dp(2f),
            paint
        )
    }

    private fun drawBatteryLevel(
        canvas: Canvas,
        left: Float,
        top: Float,
        batteryWidth: Float,
        batteryHeight: Float
    ) {
        val padding = dp(4f)

        val innerWidth = max(
            0f,
            (batteryWidth - padding * 2) * batteryLevel
        )

        paint.color = when {
            batteryLevel <= 0.2f -> Color.RED
            isCharging -> Color.rgb(40, 170, 80)
            else -> Color.rgb(60, 160, 90)
        }

        paint.style = Paint.Style.FILL

        canvas.drawRoundRect(
            RectF(
                left + padding,
                top + padding,
                left + padding + innerWidth,
                top + batteryHeight - padding
            ),
            dp(2f),
            dp(2f),
            paint
        )
    }

    private fun drawPercentage(
        canvas: Canvas,
        x: Float,
        centerY: Float
    ) {
        paint.color = Color.BLACK
        paint.textSize = dp(18f)
        paint.typeface = Typeface.DEFAULT_BOLD
        paint.textAlign = Paint.Align.LEFT
        paint.style = Paint.Style.FILL

        canvas.drawText(
            "${(batteryLevel * 100).toInt()}%",
            x,
            centerY + dp(6f),
            paint
        )
    }

    private fun drawChargingIcon(
        canvas: Canvas,
        centerX: Float,
        centerY: Float
    ) {
        paint.color = Color.rgb(230, 160, 0)
        paint.style = Paint.Style.FILL

        val bolt = Path().apply {
            moveTo(centerX + dp(4f), centerY - dp(13f))
            lineTo(centerX - dp(6f), centerY + dp(2f))
            lineTo(centerX + dp(2f), centerY + dp(2f))
            lineTo(centerX - dp(2f), centerY + dp(14f))
            lineTo(centerX + dp(12f), centerY - dp(3f))
            lineTo(centerX + dp(4f), centerY - dp(3f))
            close()
        }

        canvas.drawPath(bolt, paint)
    }
}
