extends Control
## Pantalla mínima de arranque: fondo negro, título y botón «Jugar».
## El audio se activa solo después de la primera interacción (bases, Anexo §3.4).

const SAMPLE_RATE: int = 22050
const TONE_HZ: float = 660.0
const TONE_SECONDS: float = 0.18

var _player: AudioStreamPlayer
var _status: Label


func _ready() -> void:
	var background := ColorRect.new()
	background.color = Color.BLACK
	background.set_anchors_preset(Control.PRESET_FULL_RECT)
	add_child(background)

	var column := VBoxContainer.new()
	column.set_anchors_preset(Control.PRESET_FULL_RECT)
	column.alignment = BoxContainer.ALIGNMENT_CENTER
	column.add_theme_constant_override("separation", 6)
	add_child(column)

	column.add_child(_make_label("ETSA", 32, Color(1.0, 0.85, 0.35)))
	column.add_child(_make_label("y el demonio Iwia", 12, Color(0.85, 0.85, 0.85)))

	var play := Button.new()
	play.text = "Jugar"
	play.add_theme_font_size_override("font_size", 12)
	play.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	play.pressed.connect(_on_play_pressed)
	column.add_child(play)

	_status = _make_label("", 8, Color(0.6, 0.6, 0.6))
	column.add_child(_status)

	_player = AudioStreamPlayer.new()
	add_child(_player)
	play.grab_focus()


func _make_label(text: String, font_size: int, color: Color) -> Label:
	var label := Label.new()
	label.text = text
	label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	label.add_theme_font_size_override("font_size", font_size)
	label.add_theme_color_override("font_color", color)
	return label


func _on_play_pressed() -> void:
	_player.stream = _build_tone()
	_player.play()
	_status.text = "Prueba de despliegue · Equipo Pluma viva · ESPOL PyWeekend"


func _build_tone() -> AudioStreamWAV:
	var frames: int = int(SAMPLE_RATE * TONE_SECONDS)
	var data := PackedByteArray()
	data.resize(frames * 2)
	for i: int in frames:
		var t: float = float(i) / SAMPLE_RATE
		var envelope: float = exp(-t * 18.0)
		var value: int = int(sin(TAU * TONE_HZ * t) * envelope * 12000.0)
		data.encode_s16(i * 2, value)
	var stream := AudioStreamWAV.new()
	stream.format = AudioStreamWAV.FORMAT_16_BITS
	stream.mix_rate = SAMPLE_RATE
	stream.stereo = false
	stream.data = data
	return stream
